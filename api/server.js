import express from "express";
import cors from "cors";
import ethers from "ethers";

const app = express();
app.use(cors());
app.use(express.json());

// Hardhat RPC = http://127.0.0.1:8545
const provider = new ethers.providers.JsonRpcProvider("http://127.0.0.1:8545");

// Private key Hardhat account #0
const privateKey =
  "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80";

const wallet = new ethers.Wallet(privateKey, provider);

// Contract address (hasil deploy)
const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

// ABI minimal
const abi = [
  "function storeCertificate(string certHash) public",
  "function verifyCertificate(string certHash) public view returns (bool, uint256)"
];

// Contract instance
const contract = new ethers.Contract(contractAddress, abi, wallet);

// POST /store
app.post("/store", async (req, res) => {
  const { hash } = req.body;

  try {
    const tx = await contract.storeCertificate(hash);
    await tx.wait();
    res.json({ status: "success", txHash: tx.hash });
  } catch (err) {
    res.status(400).json({ error: err.toString() });
  }
});

// GET /verify/:hash
app.get("/verify/:hash", async (req, res) => {
  const { hash } = req.params;

  try {
    const [exists, timestamp] = await contract.verifyCertificate(hash);
    res.json({ exists, timestamp });
  } catch (err) {
    res.status(400).json({ error: err.toString() });
  }
});

// Start server
app.listen(3001, () => {
  console.log("API running at http://localhost:3001");
});
