const fs = require("fs");
const path = require("path");

// ---------------------- Ambil argumen ----------------------
const args = process.argv.slice(2);
if (!args[0] || !args[1]) {
  console.error(
    "Usage: node generate-service.js <ServiceName> <apiPath> [with-slice]"
  );
  process.exit(1);
}

const toPascalCase = (str) =>
  str.replace(/(^\w|-\w|_\w|\s+\w)/g, (match) =>
    match.replace(/[-_\s]/, "").toUpperCase()
  );

const serviceName = args[0];
const apiPath = args[1];
const withSlice = args[2] === "with-slice";
const pascalName = toPascalCase(serviceName);

const serviceFolder = path.join("src/services", serviceName);
const reducerFile = path.join("src/services/reducer.tsx");
const storeFile = path.join("src/services/store.tsx");

// ---------------------- Buat folder service ----------------------
if (!fs.existsSync(serviceFolder))
  fs.mkdirSync(serviceFolder, { recursive: true });

// ---------------------- api.tsx ----------------------
const methods = ["GET", "POST", "PUT", "PATCH", "DELETE"];
let endpointCode = "";

methods.forEach((method) => {
  switch (method) {
    case "GET":
      endpointCode += `    getAll: builder.query({ query: params => ({ url: '${apiPath}', method: 'GET', params }) }),\n`;
      break;
    case "POST":
      endpointCode += `    create: builder.mutation({ query: payload => ({ url: '${apiPath}', method: 'POST', body: payload }) }),\n`;
      break;
    case "PUT":
      endpointCode += `    update: builder.mutation({ query: ({ id, ...payload }) => ({ url: \`${apiPath}/\${id}\`, method: 'PUT', body: payload }) }),\n`;
      break;
    case "PATCH":
      endpointCode += `    patch: builder.mutation({ query: ({ id, ...payload }) => ({ url: \`${apiPath}/\${id}\`, method: 'PATCH', body: payload }) }),\n`;
      break;
    case "DELETE":
      endpointCode += `    remove: builder.mutation({ query: ({ id }) => ({ url: \`${apiPath}/\${id}\`, method: 'DELETE' }) }),\n`;
      break;
  }
});

const hookNames = [
  "useLazyGetAllQuery",
  "useCreateMutation",
  "useUpdateMutation",
  "usePatchMutation",
  "useRemoveMutation",
];

const apiContent = `import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../baseQuery';

export const ${serviceName}Api = createApi({
  reducerPath: '${serviceName}Api',
  baseQuery,
  endpoints: builder => ({
${endpointCode}  }),
});

export const { ${hookNames.join(", ")} } = ${serviceName}Api;
`;

fs.writeFileSync(path.join(serviceFolder, "api.tsx"), apiContent);

// ---------------------- slice.tsx (opsional) ----------------------
if (withSlice) {
  const sliceContent = `import { createSlice } from '@reduxjs/toolkit';

interface ${serviceName}State { value: number; }

const defineInitialState = (): ${serviceName}State => ({ value: 0 });

export const ${serviceName}Slice = createSlice({
  name: '${serviceName}',
  initialState: defineInitialState(),
  reducers: {
    setValue: (state, action) => { state.value = action.payload; },
  },
});

export const { setValue } = ${serviceName}Slice.actions;
export const ${serviceName}Reducer = ${serviceName}Slice.reducer;
`;

  fs.writeFileSync(path.join(serviceFolder, "slice.tsx"), sliceContent);
}

// ---------------------- hooks.tsx ----------------------
const hooksContent = `import { useLazyGetAllQuery,
  useCreateMutation,
  useUpdateMutation,
  usePatchMutation,
  useRemoveMutation } from './api';
  import { useFormActions } from "../form/hooks";

export const use${pascalName} = () => {
  const { failureWithTimeout } = useFormActions();

  const [trigger, result] = useLazyGetAllQuery();
  const [createMutation, createResult] = useCreateMutation();
  const [updateMutation, updateResult] = useUpdateMutation();
  const [patchMutation, patchResult] = usePatchMutation();
  const [removeMutation, removeResult] = useRemoveMutation();

  const create = async (payload: any) => {
    try {
      await createMutation(payload).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const update = async (id: string | number, payload: any) => {
    try {
      await updateMutation({ id, ...payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const patch = async (id: string | number, payload: any) => {
    try {
      await patchMutation({ id, ...payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const remove = async (id: string | number) => {
    try {
      await removeMutation({ id }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  return { trigger, result, create, createResult, update, updateResult, patch, patchResult, remove, removeResult };
};
`;

fs.writeFileSync(path.join(serviceFolder, "hooks.tsx"), hooksContent);

// ---------------------- Inject ke reducer.tsx ----------------------
if (fs.existsSync(reducerFile)) {
  let reducerCode = fs.readFileSync(reducerFile, "utf8");

  // Import api
  if (!reducerCode.includes(`{ ${serviceName}Api }`)) {
    reducerCode =
      `import { ${serviceName}Api } from './${serviceName}/api';\n` +
      reducerCode;
  }

  // Import slice reducer kalau ada
  if (withSlice && !reducerCode.includes(`{ ${serviceName}Reducer }`)) {
    reducerCode =
      `import { ${serviceName}Reducer } from './${serviceName}/slice';\n` +
      reducerCode;
  }

  // Tambahkan ke apiReducers
  if (/const apiReducers = {([\s\S]*?)}/.test(reducerCode)) {
    if (!reducerCode.includes(`${serviceName}Api.reducer`)) {
      reducerCode = reducerCode.replace(
        /const apiReducers = {([\s\S]*?)}/,
        (match, p1) =>
          `const apiReducers = {${
            p1.trim() ? `\n${p1.trim()},\n` : "\n"
          }  [${serviceName}Api.reducerPath]: ${serviceName}Api.reducer\n}`
      );
    }
  } else {
    reducerCode += `\nconst apiReducers = { [${serviceName}Api.reducerPath]: ${serviceName}Api.reducer };\n`;
  }

  // Tambahkan ke sliceReducers kalau ada slice
  if (withSlice) {
    if (/const sliceReducers = {([\s\S]*?)}/.test(reducerCode)) {
      reducerCode = reducerCode.replace(
        /const sliceReducers = {([\s\S]*?)}/,
        (match, p1) => {
          // cek apakah key sudah ada
          if (new RegExp(`\\b${serviceName.toLowerCase()}\\s*:`).test(p1)) {
            return match; // udah ada, ga usah ditambah
          }

          let body = p1.trim();
          // buang koma ganda dan koma terakhir kalau ada
          body = body.replace(/,+\s*$/, "");

          return `const sliceReducers = {${
            body ? `\n${body},\n` : "\n"
          }  ${serviceName.toLowerCase()}: ${serviceName}Reducer\n}`;
        }
      );
    } else {
      reducerCode += `\nconst sliceReducers = { ${serviceName}: ${serviceName}Reducer };\n`;
    }
  }

  fs.writeFileSync(reducerFile, reducerCode, "utf8");
}

// ---------------------- Inject ke store.tsx ----------------------
if (fs.existsSync(storeFile)) {
  let storeCode = fs.readFileSync(storeFile, "utf8");

  // Import api
  if (!storeCode.includes(`{ ${serviceName}Api }`)) {
    storeCode =
      `import { ${serviceName}Api } from './${serviceName}/api';\n` + storeCode;
  }

  // Tambahkan ke middleware
  if (/const apiMiddleware: Middleware\[\] = \[(.*?)\];/s.test(storeCode)) {
    if (!storeCode.includes(`${serviceName}Api.middleware`)) {
      storeCode = storeCode.replace(
        /const apiMiddleware: Middleware\[\] = \[(.*?)\];/s,
        (match, p1) =>
          `const apiMiddleware: Middleware[] = [${
            p1.trim() ? `${p1}, ` : ""
          }${serviceName}Api.middleware];`
      );
    }
  } else if (!storeCode.includes(`${serviceName}Api.middleware`)) {
    storeCode += `\nconst apiMiddleware: Middleware[] = [${serviceName}Api.middleware];\n`;
  }

  fs.writeFileSync(storeFile, storeCode, "utf8");
}

console.log(
  `✅ Service '${serviceName}' berhasil dibuat${
    withSlice ? " dengan slice" : ""
  } dan otomatis di-inject ke reducer & store.`
);
