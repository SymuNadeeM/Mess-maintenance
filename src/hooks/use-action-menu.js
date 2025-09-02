import { useEffect, useRef, useState } from "react";

function useActionMenu() {
  const [actionOpen, setActionOpen] = useState(null);
  const actionRef = useRef(null);

  const toggleAction = (id) => {
    setActionOpen((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (actionRef.current && !actionRef.current.contains(event.target)) {
        setActionOpen(null);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return { actionOpen, toggleAction, actionRef };
}

export default useActionMenu;
