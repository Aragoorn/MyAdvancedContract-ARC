import { ethers, upgrades } from "hardhat";

async function main() {
  const MyAdvancedContract = await ethers.getContractFactory("MyAdvancedContract");
  console.log("Deploying MyAdvancedContract (Proxy)...");
  
  const contract = await upgrades.deployProxy(MyAdvancedContract, [], { 
    initializer: 'initialize',
    kind: 'uups' 
  });
  
  await contract.waitForDeployment();
  console.log("MyAdvancedContract Proxy deployed to:", await contract.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});