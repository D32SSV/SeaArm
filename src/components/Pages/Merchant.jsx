import React from "react";
import { useAuthData } from "../../hooks/useAuthData";

const Merchant = () => {
  const { data } = useAuthData();
  const { merchant } = data;
  console.log(merchant);

  return <div>Merchant</div>;
};

export default Merchant;
