// src/components/ProductForm/CasementComponent.jsx
import {
  OneCasement,
  TwoCasement,
  ThreeCasement,
  FourCasement,
} from "./components";

export const CasementComponent = ({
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
