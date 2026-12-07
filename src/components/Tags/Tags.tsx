import React from "react";

import style from "./Tags.module.scss";

interface Props {
  tags: string[];
}

export default function Tags({ tags }: Props): JSX.Element {
  return (
    <ul className={style.tags}>
      {tags.map((tag) => <li key={tag}>{tag}</li>)}
    </ul>
  );
}
