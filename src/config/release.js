import { NETWORKS } from './networks'

export const RELEASE_TAG = 'v2.4.27-testnet'
export const RELEASE_COMMIT = '95f65767bd39b2fccad49f355b7f47b9271ca82e'
export const RELEASE_VERSION = 'V2.4.27'
export const STABILIZATION_BLOCK = 50500
export const FAIRNESS_BLOCK = 73000
export const LIVENESS_V3_BLOCK = 77000
export const LIVENESS_V4_BLOCK = 97991
export const LIVENESS_V5_BLOCK = 115000
export const LIVENESS_V6_BLOCK = 115022

// Historical activations remain unchanged; WorkSeat liveness V2 activated at 323800; v2.4.27 introduces no new fork.
export const FORK_2414_BLOCK = 320000
export const WORK_SEAT_LIVENESS_V2_BLOCK = 323800
export const VRF_AVAILABILITY_V2_BLOCK = 173057
export const VRF_DKG_PREPARATION_BLOCK = 136065
export const VRF_LIVENESS_BLOCK = 136193
export const VRF_PROTOCOL_BLOCK = 136193
export const MINING_REWARD_V5_BLOCK = 153601
export const GENESIS_SHA256 = '4970159f077b62b7aa9bde1f81cb61ae837b42ef64861d7b23241e1af4d75c9f'

export const RELEASE_URL = ''

export const RELEASE_DOWNLOAD_BASE = ''

export const DOWNLOADS = []

export const RELEASE = {
  stage: NETWORKS.testnet.networkLive ? 'testnet-live' : 'prelaunch',
  testnetLive: NETWORKS.testnet.networkLive,
  mainnetLive: NETWORKS.mainnet.networkLive,
  platformLive: Object.values(NETWORKS.testnet.platform).some(Boolean),
  whitepaperLive: false,
  downloadsLive: false,
  tag: RELEASE_TAG,
  commit: RELEASE_COMMIT,
  url: RELEASE_URL,
  version: RELEASE_VERSION,
  stabilizationBlock: STABILIZATION_BLOCK,
  fairnessBlock: FAIRNESS_BLOCK,
  livenessV3Block: LIVENESS_V3_BLOCK,
  livenessV4Block: LIVENESS_V4_BLOCK,
  livenessV5Block: LIVENESS_V5_BLOCK,
  vrfDkgPreparationBlock: VRF_DKG_PREPARATION_BLOCK,
  consensusLivenessV4Block: LIVENESS_V4_BLOCK,
  vrfLivenessBlock: VRF_LIVENESS_BLOCK,
  vrfProtocolBlock: VRF_PROTOCOL_BLOCK,
  vrfAvailabilityV2Block: VRF_AVAILABILITY_V2_BLOCK,
  genesisSha256: GENESIS_SHA256,
  miningRewardV5Block: MINING_REWARD_V5_BLOCK,
  forkBlock: FORK_2414_BLOCK,
  vrfEconomicsV2Block: FORK_2414_BLOCK,
  workSeatAdmissionV2Block: FORK_2414_BLOCK,
  workSeatLivenessV2Block: WORK_SEAT_LIVENESS_V2_BLOCK,
}

export function releaseLabel() {
  return RELEASE.testnetLive
    ? 'PUBLIC TESTNET LIVE'
    : 'PUBLIC TESTNET · COMING SOON'
}

export const TESTNET_ENDPOINTS = {
  chainId: null, currency: 'TBA', rpc: '', ws: '', explorer: '',
}

export const TESTNET_BOOTNODES = []
