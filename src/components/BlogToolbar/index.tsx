import { Input, Tag, Space } from 'antd';
import type { FC } from 'react';

const { Search } = Input;

const BlogToolbar: FC<{
  tags: string[];
  selectedTag?: string;
  keyword: string;
  onSearch: (value: string) => void;
  onClear: () => void;
  onTagChange: (tag: string) => void;
}> = ({ tags, selectedTag, keyword, onSearch, onClear, onTagChange }) => {
  return (
    <div style={{ marginBottom: 24 }}>
      <Space direction="vertical" style={{ width: '100%' }}>
        <Search
          placeholder="Tìm bài viết theo tiêu đề"
          enterButton="Tìm"
          allowClear
          value={keyword}
          onSearch={onSearch}
          onChange={(event) => onSearch(event.target.value)}
        />
        <div>
          <span style={{ marginRight: 8, fontWeight: 600 }}>Thẻ:</span>
          <Tag
            color={!selectedTag ? 'blue' : 'default'}
            style={{ cursor: 'pointer' }}
            onClick={() => onTagChange('')}
          >
            Tất cả
          </Tag>
          {tags.map((tag) => (
            <Tag
              key={tag}
              color={tag === selectedTag ? 'blue' : 'default'}
              style={{ cursor: 'pointer' }}
              onClick={() => onTagChange(tag)}
            >
              {tag}
            </Tag>
          ))}
          <Tag style={{ marginLeft: 8, cursor: 'pointer' }} onClick={onClear}>
            Xóa bộ lọc
          </Tag>
        </div>
      </Space>
    </div>
  );
};

export default BlogToolbar;
