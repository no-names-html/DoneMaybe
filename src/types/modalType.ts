interface modalType {
  title?: string;
  onClose: () => void;
  footerButtons?: {
    confirm?: {
      title: string;
      isShow: boolean;
      onConfirm?: () => void;
    };
    cansel?: {
      title: string;
      isShow: boolean;
      onCansel?: () => void;
    };
    delete?: {
      title: string;
      isShow: boolean;
      onRemove?: () => void;
    };
  };
}

export type { modalType };
