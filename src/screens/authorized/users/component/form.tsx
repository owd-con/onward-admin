import { useEffect, useState } from "react";
import {
  Button,
  Divider,
  Input,
  Modal,
  Select,
  type SelectOption,
} from "../../../../components";
import { useUsergroup } from "../../../../services/usergroup/hooks";
import { useUsers } from "../../../../services/users/hooks";
import { useSelector } from "react-redux";
import type { RootState } from "../../../../services/store";
import type { UserData } from "./type";

interface FormSectionProps {
  data?: UserData;
  onClose: () => void;
}

const FormSection = ({ data, onClose }: FormSectionProps) => {
  const FormState = useSelector((state: RootState) => state.form);

  const [usergroup, setUsergroup] = useState<Array<SelectOption>>([]);
  const [fn, setFn] = useState<string>("");
  const [ln, setLn] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirm_password, setCP] = useState<string>("");
  const [ug, setUG] = useState<string>("");

  const { getUsergroup, getUsergroupResult } = useUsergroup();
  const { createUser, createUserResult, updateUser, updateUserResult } =
    useUsers();

  const onSubmit = async () => {
    const payload = {
      usergroup_id: ug,
      first_name: fn,
      last_name: ln,
      email,
      phone,
      username,
      password,
      confirm_password,
    };

    if (data) {
      updateUser({ id: data?.id, payload });
    } else {
      createUser(payload);
    }
  };

  useEffect(() => {
    getUsergroup({});
  }, []);

  useEffect(() => {
    if (getUsergroupResult?.isSuccess) {
      const u: SelectOption[] = [
        {
          label: "Choose One",
          value: "",
          disabled: true,
        },
      ];

      getUsergroupResult?.data?.data?.forEach(
        (e: { name: string; id: string }) => {
          u.push({
            label: e?.name,
            value: e?.id,
          });
        }
      );

      setUsergroup(u);
    }
  }, [getUsergroupResult]);

  useEffect(() => {
    if (createUserResult?.isSuccess || updateUserResult?.isSuccess) {
      onClose();
    }
  }, [createUserResult, updateUserResult]);

  useEffect(() => {
    if (data) {
      setUG(data?.usergroup_id ?? "");
      setFn(data?.first_name ?? "");
      setLn(data?.last_name ?? "");
      setPhone(data?.phone ?? "");
      setUsername(data?.username ?? "");
      setEmail(data?.email ?? "");
    }
  }, [data]);

  return (
    <Modal.Wrapper
      open
      onClose={() => onClose()}
      closeOnOutsideClick={false}
      className="lg:!max-w-3xl max-w-full"
    >
      <Modal.Header>
        <span className="relative before:h-1 before:w-15 before:bg-primary before:absolute before:-bottom-2">
          {data ? "Update User" : "Create New User"}
        </span>
      </Modal.Header>
      <Divider />
      <Modal.Body className="space-y-2 lg:space-y-4 overflow-auto scroll-smooth !max-h-[calc(100vh-300px)]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 ">
          <Input
            label="First Name"
            required
            value={fn}
            onChange={(v) => setFn(v?.target?.value)}
            error={FormState?.errors?.first_name as string | undefined}
          />
          <Input
            label="Last Name"
            required
            value={ln}
            onChange={(v) => setLn(v?.target?.value)}
            error={FormState?.errors?.last_name as string | undefined}
          />
          <Input
            label="Phone Number"
            required
            value={phone}
            onChange={(v) => setPhone(v?.target?.value)}
            error={FormState?.errors?.phone as string | undefined}
          />
          <Select
            label="Usergroup"
            className="capitalize"
            required
            options={usergroup}
            value={ug}
            onChange={(e) => setUG(e?.target?.value)}
            error={FormState?.errors?.usergroup_id as string | undefined}
          />
          <Input
            label="Username"
            required
            value={username}
            onChange={(v) => setUsername(v?.target?.value)}
            error={FormState?.errors?.username as string | undefined}
          />
          <Input
            label="Email"
            required
            value={email}
            onChange={(v) => setEmail(v?.target?.value)}
            error={FormState?.errors?.email as string | undefined}
          />
          <Input
            label="Password"
            required
            type="password"
            value={password}
            onChange={(v) => setPassword(v?.target?.value)}
            error={FormState?.errors?.password as string | undefined}
          />
          <Input
            label="Confirm Password"
            type="password"
            required
            value={confirm_password}
            onChange={(v) => setCP(v?.target?.value)}
            error={FormState?.errors?.confirm_password as string | undefined}
          />
        </div>
      </Modal.Body>
      <Divider />
      <Modal.Footer>
        <Button
          variant="primary"
          shape="wide"
          onClick={onSubmit}
          isLoading={createUserResult?.isLoading}
        >
          Save
        </Button>
        <Button onClick={() => onClose()}>Cancel</Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default FormSection;
