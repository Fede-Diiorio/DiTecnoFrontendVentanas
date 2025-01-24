// src/components/ProductForm/CasementComponent.jsx
import OneCasement from "./OneCasement";
import TwoCasement from "./TwoCasement";
import ThreeCasement from "./ThreeCasement";
import FourCasement from "./FourCasement";

const CasementComponent = ({
  casementQuantity,
  formData,
  handleInputChange,
  typeSpecification,
}) => {
  switch (casementQuantity) {
    case 1:
      return (
        <OneCasement
          formData={formData}
          handleInputChange={handleInputChange}
          typeSpecification={typeSpecification}
        />
      );
    case 2:
      return (
        <TwoCasement
          formData={formData}
          handleInputChange={handleInputChange}
          typeSpecification={typeSpecification}
        />
      );
    case 3:
      return (
        <ThreeCasement
          formData={formData}
          handleInputChange={handleInputChange}
          typeSpecification={typeSpecification}
        />
      );
    case 4:
      return (
        <FourCasement
          formData={formData}
          handleInputChange={handleInputChange}
          typeSpecification={typeSpecification}
        />
      );
    default:
      return null;
  }
};

export default CasementComponent;
