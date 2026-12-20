import React from 'react';
import Content from '@theme-original/DocItem/Content';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import IncidentFacts from '@site/src/components/Incidents/Facts';

// 사고 아카이브 상세 화면: 제목 바로 아래에 프런트매터 요약 표를 넣는다.
export default function ContentWrapper(props) {
  const {frontMatter} = useDoc();
  if (!frontMatter.inc_id) return <Content {...props} />;
  return (
    <Content {...props}>
      <IncidentFacts />
      {props.children}
    </Content>
  );
}
