import axios from "axios";
import { API__ENDPOINT } from "../Post/Post";
import { Button, Form, Input, Card } from "antd";
import { toast } from "react-toastify";
import { useState } from "react";

export const CreatePost = () => {
  const [createdPost, setCreatedPost] = useState(null);
  const [loading, setLoading] = useState(false);

  const createPost = async (values) => {
    const body = {
      title: values.title,
      body: values.body,
      userId: 2,
    };

    try {
      setLoading(true);
      const res = await axios.post(`${API__ENDPOINT}/add`, body);
      if (res.status >= 200 && res.status < 300) {
        setCreatedPost(res.data);    
        toast.success("Пост создан");
      }
    } catch (e) {
      console.log(e);
      toast.error("Не удалось создать пост");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Form layout="vertical" onFinish={createPost}>
        <Form.Item
          label="Заголовок"
          name="title"
          rules={[{ required: true, message: "Введите заголовок" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Текст"
          name="body"
          rules={[{ required: true, message: "Введите текст поста" }]}
        >
          <Input.TextArea rows={4} />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" loading={loading}>
            Создать
          </Button>
        </Form.Item>
      </Form>

      {createdPost && (
        <Card style={{width:"500px", margin:"0 auto"}}>
        <div key={createdPost.id}>
            <ul>
                <li>id:{createdPost.id}</li>
                <li>Title:{createdPost.title}</li>
                <li>Body:{createdPost.body}</li>
            </ul>
        </div>
        </Card>
      )}
    </>
  );
};
