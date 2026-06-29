import classes from "@src/components/ui/bigModal/BigModal.module.scss";
import MyButton from "../MyButton/MyButton";
import type { ReactNode } from "react";

interface props {
  children: ReactNode;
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

let BigModal = ({
  children,
  title = "Title",
  onClose,
  footerButtons,
}: props) => {
  return (
    <div className={classes.modal}>
      <div className={classes.paper}>
        <div className={classes.modal__header}>
          <p>{title}</p>
          <MyButton variant="danger" onClick={onClose}>
            X
          </MyButton>
        </div>
        <div className={classes.modal__content}>{children}</div>
        {!footerButtons || (
          <div className={classes.modal__footer}>
            {!footerButtons?.cansel?.isShow || (
              <MyButton
                variant="outline"
                onClick={footerButtons.cansel.onCansel}
              >
                {footerButtons.cansel.title || "Cansel"}
              </MyButton>
            )}
            {!footerButtons?.delete?.isShow || (
              <MyButton
                variant="danger"
                onClick={footerButtons.delete.onRemove}
              >
                {footerButtons.delete.title || "Cansel"}
              </MyButton>
            )}
            {!footerButtons?.confirm?.isShow || (
              <MyButton
                variant="success"
                onClick={footerButtons.confirm.onConfirm}
              >
                {footerButtons.confirm.title}
              </MyButton>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default BigModal;
