import React from 'react';
import Link from '@docusaurus/Link';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import Title from '@theme-original/BlogPostItem/Header/Title';
import {weekly} from '@site/src/components/postLabel';

// 목록에서는 주간 브리핑 제목을 "2026-W49 · 11월 30일 ~ 12월 6일"로 줄여 보여 준다.
// (배지에 이미 '주간 브리핑'이 있으므로 같은 말을 두 번 쓰지 않는다. 글 페이지 제목은 그대로)
export default function TitleWrapper(props) {
  const {metadata, isBlogPostPage} = useBlogPost();
  const w = !isBlogPostPage && weekly(metadata.title);
  if (!w) return <Title {...props} />;
  return (
    <h2 className="news-title" title={metadata.title}>
      <Link to={metadata.permalink}>
        {w.week}<span className="news-title__range"> · {w.range}</span>
      </Link>
    </h2>
  );
}
