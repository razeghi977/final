import { createSlice, current } from "@reduxjs/toolkit";

const KEY = "digikala-user";

const defaultState = {
  isLoggedIn: true,
  name: "کاربر دیجی‌کالا",
  phone: "09123456789",
  wallet: 0,
  orders: [],
};

const load = () => {
  try {
    const saved = localStorage.getItem(KEY);
    return saved ? { ...defaultState, ...JSON.parse(saved) } : defaultState;
  } catch {
    return defaultState;
  }
};

const save = (state) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(current(state)));
  } catch {
    /* ذخیره‌سازی در دسترس نیست */
  }
};

const userSlice = createSlice({
  name: "user",
  initialState: load(),
  reducers: {
    login: (state, action) => {
      state.isLoggedIn = true;
      state.phone = action.payload.phone;
      if (action.payload.name) state.name = action.payload.name;
      save(state);
    },
    logout: (state) => {
      state.isLoggedIn = false;
      save(state);
    },
    updateProfile: (state, action) => {
      state.name = action.payload.name;
      state.phone = action.payload.phone;
      save(state);
    },
    addToWallet: (state, action) => {
      state.wallet += action.payload;
      save(state);
    },
    placeOrder: (state, action) => {
      state.orders.unshift({
        id: Date.now(),
        date: new Date().toISOString(),
        status: "pending",
        total: action.payload.total,
        items: action.payload.items.map((i) => ({
          id: i.id,
          title: i.title || i.description,
          count: i.count,
          price: Number(i.price ?? i.realprice) || 0,
        })),
      });
      save(state);
    },
    payOrder: (state, action) => {
      const order = state.orders.find((o) => o.id === action.payload);
      if (order && order.status === "pending" && state.wallet >= order.total) {
        state.wallet -= order.total;
        order.status = "processing";
        save(state);
      }
    },
    setOrderStatus: (state, action) => {
      const order = state.orders.find((o) => o.id === action.payload.id);
      if (order) {
        order.status = action.payload.status;
        save(state);
      }
    },
  },
});

export const {
  login,
  logout,
  updateProfile,
  addToWallet,
  placeOrder,
  payOrder,
  setOrderStatus,
} = userSlice.actions;

export default userSlice.reducer;
