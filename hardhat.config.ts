import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import "@openzeppelin/hardhat-upgrades";

const config: HardhatUserConfig = {
  // برای قرارداد Escrow نسخه 0.8.34 و برای MyAdvancedContract نسخه 0.8.20 مناسب است
  solidity: {
    compilers: [
      { version: "0.8.20" },
      { version: "0.8.34" }
    ]
  },
  networks: {
    arc: {
      url: "https://testnet.arc.network",
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
    },
  },
};

export default config;