import { useSelector } from "react-redux";

export const usePageComponents = () => {
  /**
   * @activeSection {object} {action: 'accountsBalance', label: 'Solde'}
   */
  const activeSection = useSelector((state) => state.mesComptes.activeSection);

  if (activeSection.action === "accountsBalance") {
    return <MainCategories />;
  }

  return null;
};
