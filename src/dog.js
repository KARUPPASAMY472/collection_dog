import dog1 from "./assets/images/dog1.jpeg";
import dog2 from "./assets/images/dog2.jpeg";
import dog3 from "./assets/images/dog3.jpeg";

function Apsi() {
  const products = [
    { id: 1, name: "Julie's Rabbit Ears", image: dog1 },
    { id: 2, name: "The Innocent Look", image: dog2 },
    { id: 3, name: "Big Eyed Buggy", image: dog3 },
    { id: 1, name: "The Saint Doggo", image: dog1 },
    { id: 1, name: "Julie's Rabbit Ears", image: dog1 },
    { id: 2, name: "The Innocent Look", image: dog2 },
    { id: 3, name: "Big Eyed Buggy", image: dog3 },
    { id: 1, name: "The Saint Doggo", image: dog1 },
  ];

  return (
    <div className="dogimg container">
      {products.map(product => (
        <div className="imgborder" key={product.id} >
          <img src={product.image} alt={product.name}  />
          <i>{product.name}</i>
        </div>
      ))}
    </div>
  );
}

export default Apsi;
