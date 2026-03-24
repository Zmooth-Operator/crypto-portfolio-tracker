import axios from "axios";

interface Portfolio {
  bitcoin: number;
  ethereum: number;
  solana: number;
}

interface Prices {
  bitcoin: { eur: number };
  ethereum: { eur: number };
  solana: { eur: number };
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

const getBiggestPosition = (values: { [key: string]: number }): string => {
  let biggest = "";
  let highestValue = 0;

  Object.entries(values).forEach(([coin, value]) => {
    if (value > highestValue) {
      highestValue = value;
      biggest = coin;
    }
  });

  return biggest;
};

const calculatePortfolio = async () => {
  const prices = await getPrices();

  const values = {
    Bitcoin: myPortfolio.bitcoin * prices.bitcoin.eur,
    Ethereum: myPortfolio.ethereum * prices.ethereum.eur,
    Solana: myPortfolio.solana * prices.solana.eur,
  };

  const total = Object.values(values).reduce((sum, val) => sum + val, 0);
  const biggest = getBiggestPosition(values);

  console.log("=== Portfolio Value ===");
  Object.entries(values).forEach(([coin, value]) => {
    const percentage = ((value / total) * 100).toFixed(1);
    console.log(`${coin}: €${value.toFixed(2)} (${percentage}%)`);
  });
  console.log(`\nTotal: €${total.toFixed(2)}`);
  console.log(`Biggest position: ${biggest}`);
};

calculatePortfolio();