import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/aut";

interface LoginForm {
  user: string;
  password: string;
}

export const Login = () => {
  const {
    register,
    handleSubmit,
  } = useForm<LoginForm>();
  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (data: LoginForm) => {
    try {
      await login(data.user, data.password);
      navigate("/home");
    } catch (error) {
      alert("Login fallido");
    }
  };

  return (
    <div style={{
        width: "100%",
        height: "100%",
        backgroundColor: 'white',
        display: "flex",
        alignItems: "center",
        flexDirection: "column",
      }}>
      <p style={{
        color: "black",
      }}
      >Iniciar sesion</p>
      <form
        style={{
          display: "flex",
          gap: "20px",
          alignItems: "center",
          width: "250px",
          height: "200px",
          flexDirection: "column",
        }}
        onSubmit={handleSubmit(onSubmit)}
      >
        <input
        style={{
          height: "20px",
        }}
          {...register("user")}
          placeholder="User"
        />
        <input
        style={{
          height: "20px",
        }}
          {...register("password")}
          type="password"
          placeholder="Password"
        />
        <button type="submit">Continuar</button>
      </form>
    </div>
  );
};
