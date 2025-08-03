import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ email, password }) => {
    await new Promise((resolve) => setTimeout(resolve, 1000)); 

    if (email === "test@test.com" && password === "123456") {
      return { email, token: "fake-jwt-token" };
    } else {
      throw new Error("Invalid credentials");
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
