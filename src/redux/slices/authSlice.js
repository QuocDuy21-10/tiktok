import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authService } from '~/services';
import { useLocalStorage } from '~/hooks';

// eslint-disable-next-line react-hooks/rules-of-hooks
const { setDataStorage, deleteStorage } = useLocalStorage();
const initialState = {
    //Trạng thái xác thực (đã đăng nhập hay chưa)
    isAuth: false,
    currentUser: {},
};
// get current user action
export const getCurrentUser = createAsyncThunk(
    'auth/getCurrentUser',
    async () => {
        const currentUser = await authService.getCurrentUser();
        return currentUser;
    },
);
// register action
export const register = createAsyncThunk(
    'auth/register',
    async (registerData) => {
        const responseData = await authService.register(registerData);
        return responseData;
    },
);
// login action
export const login = createAsyncThunk('auth/login', async (loginData) => {
    const responseData = await authService.login(loginData);
    return responseData;
});
// logout action
export const logout = createAsyncThunk('auth/logout', async () => {
    const responseData = await authService.logout();
    return responseData;
});
const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        //Chuyển đổi trạng thái isAuth (đã đăng nhập <-> chưa đăng nhập).
        toggle: (state) => {
            state.isAuth = !state.isAuth;
        },
        updateCurrentUser: (state, action) => {
            const newCurrentUser = action.payload;
            state.currentUser = newCurrentUser;
        },
    },
    //Xử lý các hành động bên ngoài slice
    extraReducers: (builder) => {
        builder
            //Khi lấy thông tin người dùng thành công
            .addCase(getCurrentUser.fulfilled, (state, action) => {
                // Get user failed
                if (action?.payload?.nickname) {
                    state.isAuth = true;
                    state.currentUser = action.payload;
                }
            })
            .addCase(register.fulfilled, (state, action) => {
                const useraData = action.payload.data;
                if (useraData?.nickname) {
                    // Save the token to local storage
                    const token = action.payload.meta.token;
                    const dataStorage = {
                        token,
                    };
                    // Lưu token vào Local Storage.
                    setDataStorage(dataStorage);
                }
            })
            //Khi đăng nhập thành công
            .addCase(login.fulfilled, (state, action) => {
                const useraData = action.payload.data;
                if (useraData?.nickname) {
                    // Save the token to local storage
                    const token = action.payload.meta.token;
                    const dataStorage = {
                        token,
                    };
                    // Lưu token vào Local Storage.
                    setDataStorage(dataStorage);
                }
            })
            //Khi đăng xuất thành công
            .addCase(logout.fulfilled, (state, action) => {
                // Remove the token from local storage
                if (!action.payload) {
                    deleteStorage();
                    state.isAuth = false;
                    state.currentUser = {};
                }
            });
    },
});
const { reducer, actions } = authSlice;

export const { toggle, updateCurrentUser } = actions;

export default reducer;
