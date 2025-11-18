async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying with account:", deployer.address);

  const Cert = await ethers.getContractFactory("Certificate");
  const cert = await Cert.deploy();

  await cert.deployed();

  console.log("Certificate contract deployed to:", cert.address);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
