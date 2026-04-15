import { useEffect, useState } from "react";
import API from "../../services/Api";

const CarList = () => {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    API.get("/car").then(res => setCars(res.data));
  }, []);

  return (
    <div>
      <h2>Cars</h2>
      {cars.map(car => (
        <div key={car._id}>
          <h3>{car.title}</h3>
          <p>₹{car.price}</p>
        
          
        </div>
        
      ))}
      
      

    </div>
    
  );
};

export default CarList;