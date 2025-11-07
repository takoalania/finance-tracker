import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { useAuthStore } from '../store/auth';
import { useRegisterMutation } from '../api/auth';

const schema = z.object({
    email: z.string().email(),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string(),
})
.refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match'
});

type RegisterForm = z.infer<typeof schema>;

const Register = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterForm>({
        resolver: zodResolver(schema)
    }); 

    const navigate = useNavigate();
    const setToken = useAuthStore((state) => state.setToken);
    const { mutateAsync: registerUser, isPending, error } = useRegisterMutation();

    const onSubmit = async (data: RegisterForm) => {
        const { confirmPassword, ...payload} = data;

        try {
            const res = await registerUser(payload);

            if (res.token) {
                setToken(res.token);
                navigate('/dashboard');
            } else {
                navigate('/login');
            }
        } catch (err) {
            console.error('Register failed ', err)
        }
    }

  return (
    <div style={{ maxWidth: 400, margin: '2rem auto', padding: '1rem' }}>
        <h2>Register</h2>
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

            <div>
                <label>Confirm Password</label>
                <input type="password" {...register('confirmPassword')} />
                {errors.confirmPassword  && <p>{errors.confirmPassword .message}</p>}
            </div>

            <button type="submit" disabled={isPending}>
                {isPending ? 'Registering...' : 'Register'}
            </button>

            {error && <p style={{ color: 'red' }}>{(error as Error).message}</p>}
        </form>
    </div>
  )
}

export default Register