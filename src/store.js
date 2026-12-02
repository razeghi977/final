import { configureStore } from '@reduxjs/toolkit'
import mobileReducer  from "./redux/Mobile/mobileSlice"
import laptopReducer from "./redux/laptop/laptopSlice"
import digitalReducer from "./redux/Digital/digitalSlice"
import lvazemReducer from "./redux/lvazem/lvazemSlice"
import autoReducer from "./redux/Auto/autoSlice"
import cartReducer from "./redux/cart/cartSlice"
import shegeftReducer from "./redux/Shegheft/shegheftSlice"
import picture1Reducer from "./redux/Picture/pictureSlice"
import blackFridayReducer from "./redux/BlackFriday/blackFriday"
import picture2Reducer from "./redux/picture2/picture2Slice.js"
import azadehReducer from "./redux/Azadeh/azadehPicture.js"
import twoPicture1Reducer from "./redux/twopicture1/twoPicture1.js"
import keremReducer from "./redux/Kerem/keremSlice.js"
import iconsReducer from "./redux/Icons/iconsSlice.js"
import userReducer from "./redux/userSlice/userSlice.js"
import mobileResReducer from "./redux/MobileRes/mobileRes.js"
import laptopResReducer from "./redux/laptopRes/laptopRes.js"
import digitalResReducer from "./redux/digitalRes/digitalRes.js"
import lavazemResReducer from "./redux/lavazemRes/lavazemRes.js"

export const store = configureStore({
  reducer: {
    mobile:mobileReducer,
    laptop:laptopReducer,
    digital:digitalReducer,
    lvazem:lvazemReducer,
    auto:autoReducer,
    cart:cartReducer,
    shegeft:shegeftReducer,
    picture1:picture1Reducer,
    blackFriday:blackFridayReducer,
    picture2:picture2Reducer,
    azadeh:azadehReducer,
    twoPicture1:twoPicture1Reducer,
    kerem:keremReducer,
    icons:iconsReducer,
    user: userReducer,
    mobileRes:mobileResReducer,
    laptopRes:laptopResReducer,
    digitalRes:digitalResReducer,
    lavazemRes:lavazemResReducer,
  }
})