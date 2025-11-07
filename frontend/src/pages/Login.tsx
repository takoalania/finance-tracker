import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod'
import { useAuthStore } from '../store/auth';
import { useLogindMutation } from '../api/auth';

const schema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});

type loginForm = z.infer<typeof schema>;

const Login = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<loginForm>({ resolver: zodResolver(schema) });

    const navigate = useNavigate();
    const setToken = useAuthStore((state) => state.setToken);
    const { mutateAsync: login, isPending, error } = useLogindMutation();

    const onSubmit = async (data: loginForm) => {
        try {
            const res = await login(data);
            setToken(res.token);
            navigate('/dashboard');
        } catch (error) {
            console.error('Logind failed, ', error);
        }
    }

  return (
    <div style={{ maxWidth: 400, margin: '0 auto' }}>
        <h2>Login</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
            <div>
                <label>Email</label>
                <input type="email" {...register('email')} />
                {errors.email && <p>{errors.email.message}</p>}
            </div>

            <div>
                <label>Password</label>
                <input type="password" {...register('password')} />
                {errors.password && <p>{errors.password.message}</p>}
            </div>

            <button type="submit" disabled={isPending}>
                {isPending ? 'Logging in...' : 'Login'}
            </button>

            {error && <p style={{ color: 'red' }}>{(error as Error).message}</p>}
        </form>
    </div>
  )
}

export default Login