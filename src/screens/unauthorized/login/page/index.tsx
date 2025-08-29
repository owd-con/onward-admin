import { useState } from "react";
import { Button, Divider, Input } from "../../../../components";
import { useAuth } from "../../../../services/auth/hooks";
import { useSelector } from "react-redux";
import type { RootState } from "../../../../services/store";

const LoginPage = () => {
  const FormState = useSelector((state: RootState) => state.form);
  const [username, setUsername] = useState(String);
  const [password, setPassword] = useState(String);
  const { login, loginResult } = useAuth();

  const doLogin = async () => {
    const payload = {
      identifier: username,
      password,
    };

    login(payload);
  };

  return (
    <div className="mx-auto flex lg:w-6xl w-full h-screen my-8">
      <div className="w-1/3 h-full flex place-content-center flex-col pe-8">
        <h3 className="text-4xl font-bold mb-5">Welcome back!</h3>
        <p className="text-lg">
          Ship to over 35 country globally with our trusted Carriers.
        </p>
        <Divider />
        <div className="space-y-5 mb-3">
          <Input
            label="Email"
            placeholder="your@email.com"
            value={username}
            onChange={(e) => setUsername(e?.target?.value)}
            error={FormState?.errors?.identifier as string | ''}
          />

          <Input
            label="Password"
            placeholder="Type your password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e?.target?.value)}
            error={FormState?.errors?.password as string | ''}
          />
          <Button
            shape="block"
            onClick={doLogin}
            isLoading={loginResult?.isLoading}
          >
            Login
          </Button>
        </div>
      </div>
      <div className="w-2/3 h-full bg-[url('signin.png')] bg-no-repeat bg-center bg-cover rounded-4xl">
        <div className="p-12 space-y-5 max-w-xl">
          <h1 className="text-7xl text-white">Trusted by 50+ Shippers</h1>
          <p className="text-white text-lg">
            Onward is a non-linear B2B logistics marketplace connects Indonesian
            shippers with trusted carriers and freight forwarders
          </p>
        </div>
      </div>
    </div>
  );
};
export default LoginPage;
