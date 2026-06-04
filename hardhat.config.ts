import "dotenv/config";
import hardhatIgnitionEthers from "@nomicfoundation/hardhat-ignition-ethers";

const SEPOLIA_RPC_URL = process.env.SEPOLIA_RPC_URL;
const SEPOLIA_PRIVATE_KEY = process.env.SEPOLIA_PRIVATE_KEY;

if (!SEPOLIA_RPC_URL) {
  throw new Error("Falta SEPOLIA_RPC_URL en .env");
}

if (!SEPOLIA_PRIVATE_KEY) {
  throw new Error("Falta SEPOLIA_PRIVATE_KEY en .env");
}

export default {
  plugins: [hardhatIgnitionEthers],
  solidity: "0.8.28",

  networks: {
    sepolia: {
      type: "http",
      chainType: "l1",
      url: SEPOLIA_RPC_URL,
      accounts: [SEPOLIA_PRIVATE_KEY],
    },
  },
};