import { HardhatRuntimeEnvironment } from 'hardhat/types';

declare var hre: HardhatRuntimeEnvironment;

type TenderlyNetwork = {
  getHead: () => Promise<string | undefined>;
  setHead: (headId: string) => Promise<void>;
};

export const getTenderlyNetwork = (): TenderlyNetwork | undefined =>
  (hre as HardhatRuntimeEnvironment & { tenderlyNetwork?: TenderlyNetwork }).tenderlyNetwork;

export const usingTenderly = () =>
  Boolean(getTenderlyNetwork()) &&
  ((hre as HardhatRuntimeEnvironment).network.name.includes('tenderly') ||
    process.env.TENDERLY === 'true');
