import { ethers } from "ethers";

let provider: ethers.BrowserProvider | null = null;

// Solo inicializamos provider si estamos en cliente
if (typeof window !== "undefined" && window.ethereum) {
  provider = new ethers.BrowserProvider(window.ethereum);
}

// Función para obtener signer de forma segura
export const getSigner = async () => {
  if (!provider) throw new Error("Wallet not found");
  return await provider.getSigner();
};

// Función para mintear NFT
export const mintNFT = async (metadata: { name: string; description: string; image: string }) => {
  const signer = await getSigner();
  const contractAddress = "0xTU_CONTRATO_NFT_AQUI"; // Reemplaza con tu contrato real
  const abi = ["function mint(address to, string memory uri) public returns (uint256)"];
  const contract = new ethers.Contract(contractAddress, abi, signer);

  const tx = await contract.mint(await signer.getAddress(), JSON.stringify(metadata));
  return tx.wait();
};
