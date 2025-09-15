/*
 * @Author: your name
 * @Date: 2021-08-02 00:30:53
 * @LastEditTime: 2021-10-23 00:05:03
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \aircityinit\src\utils\auth.js
 */
import Cookies from "js-cookie";

const TokenKey = "token";
const getToken = () => {
  return Cookies.get(TokenKey);
};
const setToken = (token) => {
  return Cookies.set(TokenKey, token);
};

const removeToken = () => {
  return Cookies.remove(TokenKey);
};
export { getToken, setToken, removeToken };
