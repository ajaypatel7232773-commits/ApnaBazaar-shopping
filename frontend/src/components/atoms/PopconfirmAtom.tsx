import React from 'react';
import { Popconfirm, PopconfirmProps } from 'antd';

// AntD ke props ko extend kar rahe hain taaki saare native props support karein
interface CustomPopconfirmProps extends PopconfirmProps {
  children: React.ReactNode;
}

const PopconfirmAtom: React.FC<CustomPopconfirmProps> = ({
  children,
  title = "Are you sure?", // Default Title
  description = "This action cannot be undone.", // Default Description
  okText = "Yes",
  cancelText = "Cancel",
  placement = "top", // Default position
  ...restProps // Baaki saare props (jaise onConfirm, onCancel) yahan aayenge
}) => {
  return (
    <Popconfirm
      title={title}
      description={description}
      okText={okText}
      cancelText={cancelText}
      placement={placement}
      okButtonProps={{ style: { backgroundColor: '#ff4d4d', borderColor: '#ff4d4d' } }} // Match your brand color
      {...restProps}
    >
      {children}
    </Popconfirm>
  );
};

export default PopconfirmAtom;