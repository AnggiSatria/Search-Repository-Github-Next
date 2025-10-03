declare module "react-search-input" {
  import * as React from "react";

  export interface SearchInputProps {
    className?: string;
    placeholder?: string;
    onChange: (term: string) => void;
    value?: string;
  }

  export default class SearchInput extends React.Component<SearchInputProps> {}
}
