const networkConfig = {
    default: { name: "hardhat", keepersUpdateInterval: "30" },
    31337: {
        name: "localhost",
        subscriptionId: process.env.VRF_SUBSCRIPTION_ID || "5844",
        gasLane: process.env.VRF_GAS_LANE || "0xd89b2bf150e3b9e13446986e571fb9cab24b13cea0a43ea20a6049a85cc807cc",
        keepersUpdateInterval: "30",
        raffleEntranceFee: "100000000000000000",
        callbackGasLimit: "500000",
    },
    11155111: {
        name: "sepolia",
        subscriptionId: process.env.VRF_SUBSCRIPTION_ID || "",
        gasLane: process.env.VRF_GAS_LANE || "",
        keepersUpdateInterval: "30",
        raffleEntranceFee: process.env.RAFFLE_ENTRANCE_FEE || "100000000000000000",
        callbackGasLimit: process.env.VRF_CALLBACK_GAS_LIMIT || "500000",
        vrfCoordinatorV2: process.env.VRF_COORDINATOR_V2 || "",
    },
    1: { name: "mainnet", keepersUpdateInterval: "30" },
}

const developmentChains = ["hardhat", "localhost"]
const VERIFICATION_BLOCK_CONFIRMATIONS = 2

module.exports = {
    networkConfig,
    developmentChains,
    VERIFICATION_BLOCK_CONFIRMATIONS,
}
