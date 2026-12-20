import React from 'react';
import Footer from '@theme-original/BlogPostItem/Footer';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import RelatedIncidents from '@site/src/components/Incidents/Related';

// 글 화면(목록이 아닌 곳) 끝에 "이 글에서 다룬 사고" 상자를 붙인다.
export default function FooterWrapper(props) {
  const {metadata, isBlogPostPage} = useBlogPost();
  return (
    <>
      {isBlogPostPage && <RelatedIncidents permalink={metadata.permalink} />}
      <Footer {...props} />
    </>
  );
}
