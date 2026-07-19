import { expect } from "chai";
import { ethers, upgrades } from "hardhat";

describe("MyAdvancedContract (Proxy)", function () {
  it("Should set and get data via Proxy", async function () {
    const Contract = await ethers.getContractFactory("MyAdvancedContract");
    const instance = await upgrades.deployProxy(Contract, [], { initializer: 'initialize' });
    
    await instance.setData(42);
    expect(await instance.data()).to.equal(42);
  });
});