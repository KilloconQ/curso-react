interface Props {
  searches: string[];
  onLabelClicked: (term: string) => void;
}

export const PreviousSearches = ({ searches, onLabelClicked }: Props) => {
  return (
    <div className="previous-searches ">
      <h2>Busquedas Anteriores</h2>
      <ul className="previous-searches-list">
        {/* {  */}
        {/*   searches.map((search) => ( */}
        {/*     <li key={search}>{search}</li> */}
        {/*   ) */}
        {/* } */}

        {searches.map((search) => (
          <li key={search} onClick={() => onLabelClicked(search)}>
            {search}
          </li>
        ))}
      </ul>
    </div>
  );
};
