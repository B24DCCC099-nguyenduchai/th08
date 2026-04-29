import { useEffect, useMemo, useState } from 'react';
import { connect, Link } from 'umi';
import type { Dispatch } from 'umi';
import type { BlogState } from '@/models/blog';
import { Card, Table, Button, Modal, Form, Input, Select, Tag, Space } from 'antd';
import CustomEditor from '@/components/CustomEditor';

const { TextArea } = Input;
const { Option } = Select;

const PostsPage = ({ blog, dispatch }: { blog: BlogState; dispatch: Dispatch }) => {
  const [visible, setVisible] = useState(false);
  const [currentPost, setCurrentPost] = useState<any>(undefined);
  const [form] = Form.useForm();

  useEffect(() => {
    dispatch({ type: 'blog/fetchAll' });
  }, [dispatch]);

  const tagsOptions = useMemo(() => blog.tags, [blog.tags]);

  const handleOpenModal = (post?: any) => {
    setCurrentPost(post);
    form.setFieldsValue({
      title: post?.title,
      summary: post?.summary,
      content: post?.content,
      tags: post?.tags || [],
    });
    setVisible(true);
  };

  const handleSave = async () => {
    const values = await form.validateFields();
    dispatch({
      type: 'blog/savePost',
      payload: {
        _id: currentPost?._id,
        ...values,
      },
    });
    setVisible(false);
    form.resetFields();
    setCurrentPost(undefined);
  };

  const columns = [
    {
      title: 'Tiêu đề',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: 'Thẻ',
      dataIndex: 'tags',
      key: 'tags',
      render: (tags: string[]) => (
        <Space wrap>
          {tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </Space>
      ),
    },
    {
      title: 'Lượt xem',
      dataIndex: 'views',
      key: 'views',
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_: any, record: any) => (
        <Space>
          <Button type="link" onClick={() => handleOpenModal(record)}>
            Sửa
          </Button>
          <Link to={`/blog/detail/${record.slug}`}>Xem</Link>
        </Space>
      ),
    },
  ];

  return (
    <Card style={{ margin: '24px 0' }} title="Quản lý bài viết">
      <Button type="primary" style={{ marginBottom: 16 }} onClick={() => handleOpenModal()}>
        Thêm bài viết mới
      </Button>
      <Table rowKey="_id" dataSource={blog.posts} columns={columns} />

      <Modal title={currentPost ? 'Sửa bài viết' : 'Thêm bài viết'} visible={visible} onOk={handleSave} onCancel={() => setVisible(false)} width={900}>
        <Form layout="vertical" form={form} initialValues={{ tags: [] }}>
          <Form.Item name="title" label="Tiêu đề" rules={[{ required: true, message: 'Vui lòng nhập tiêu đề' }]}> 
            <Input />
          </Form.Item>
          <Form.Item name="summary" label="Tóm tắt" rules={[{ required: true, message: 'Vui lòng nhập tóm tắt' }]}> 
            <TextArea rows={3} />
          </Form.Item>
          <Form.Item name="tags" label="Thẻ">
            <Select mode="tags" style={{ width: '100%' }} tokenSeparators={[',']}>
              {tagsOptions.map((tag) => (
                <Option value={tag} key={tag}>
                  {tag}
                </Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item name="content" label="Nội dung" rules={[{ required: true, message: 'Vui lòng nhập nội dung' }]}> 
            <CustomEditor />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default connect(({ blog }: { blog: BlogState }) => ({ blog }))(PostsPage);
