import React from "react";

import style from "./Tags.module.scss";

interface Props {
  tags: string[];
  className?: string;
}

export default function Tags({ tags, className }: Props): JSX.Element {
  return (
    <ul className={className ? `${style.tags} ${className}` : style.tags}>
      {tags.map((tag) => <li key={tag}>{tag}</li>)}
    </ul>
  );
}
