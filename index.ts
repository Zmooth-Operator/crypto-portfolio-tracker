import axios from "axios";

interface Portfolio {
  bitcoin: number;
  ethereum: number;
  solana: number;
}

interface Prices {
  bitcoin: number;
  ethereum: number;
  solana: number;
}

const myPortfolio: Portfolio = {
  bitcoin: 0.5,
  ethereum: 2,
  solana: 10,
};

const getPrices = async (): Promise<Prices> => {
  const response = await axios.get(
    "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=eur"
  );
  return response.data;
};

const calculatePortfolio = async () => {
  const prices = await getPrices();

  const btcValue = myPortfolio.bitcoin * prices.bitcoin.eur;
  const ethValue = myPortfolio.ethereum * prices.ethereum.eur;
  const solValue = myPortfolio.solana * prices.solana.eur;
  const total = btcValue + ethValue + solValue;

  console.log("=== Portfolio Value ===");
  console.log(`Bitcoin: €${btcValue.toFixed(2)}`);
  console.log(`Ethereum: €${ethValue.toFixed(2)}`);
  console.log(`Solana: €${solValue.toFixed(2)}`);
  console.log(`Total: €${total.toFixed(2)}`);
};

calculatePortfolio();