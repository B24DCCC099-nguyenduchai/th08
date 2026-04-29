import { useEffect, useMemo } from 'react';
import { connect } from 'umi';
import type { Dispatch } from 'umi';
import type { BlogState } from '@/models/blog';
import { Card, Badge, Button, Table } from 'antd';

const TagsPage = ({ blog, dispatch }: { blog: BlogState; dispatch: Dispatch }) => {
  useEffect(() => {
    dispatch({ type: 'blog/fetchAll' });
  }, [dispatch]);

  const dataSource = useMemo(
    () => blog.tags.map((tag) => ({
      key: tag,
      tag,
      count: blog.posts.filter((post) => post.tags.includes(tag)).length,
    })),
    [blog.posts, blog.tags],
  );

  const columns = [
    {
      title: 'Tên thẻ',
      dataIndex: 'tag',
      key: 'tag',
    },
    {
      title: 'Số bài',
      dataIndex: 'count',
      key: 'count',
      render: (count: number) => <Badge count={count} />,
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_: any, record: any) => (
        <Button danger onClick={() => dispatch({ type: 'blog/deleteTag', payload: record.tag })}>
          Xóa thẻ
        </Button>
      ),
    },
  ];

  return (
    <Card style={{ margin: '24px 0' }} title="Quản lý thẻ">
      <Table dataSource={dataSource} columns={columns} pagination={false} />
    </Card>
  );
};

export default connect(({ blog }: { blog: BlogState }) => ({ blog }))(TagsPage);
