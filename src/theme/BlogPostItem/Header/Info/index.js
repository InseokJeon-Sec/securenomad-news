import React from 'react';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import Info from '@theme-original/BlogPostItem/Header/Info';

// 날짜 앞에 글 종류를 붙인다: 주간 브리핑 / 이슈 정리 / 메모
function kind(metadata) {
  if (metadata.permalink.startsWith('/notes')) return ['memo', '메모'];
  if (metadata.title.startsWith('주간 보안 브리핑')) return ['weekly', '주간 브리핑'];
  return ['issue', '이슈 정리'];
}

export default function InfoWrapper(props) {
  const {metadata, isBlogPostPage} = useBlogPost();
  const [id, label] = kind(metadata);
  return (
    <div className={`news-meta news-meta--${id}${isBlogPostPage ? ' news-meta--page' : ''}`}>
      <span className="news-kind">{label}</span>
      <Info {...props} />
    </div>
  );
}
