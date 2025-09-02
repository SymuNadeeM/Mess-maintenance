import { cn } from "@/lib/utils";
import { X } from "lucide-react";
import { forwardRef, useEffect } from "react";

const AlertDialog = ({ isOpen, onClose, children }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = ""; // Re-enable scrolling
    }
    // Clean up to prevent issues when the component unmounts
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    isOpen && (
      <div
        className={cn(
          "fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/30",
          isOpen ? "animate-fade-in" : "animate-fade-out",
        )}
      >
        {children}
        <div
          className="absolute inset-0"
          onClick={onClose}
          aria-hidden="true"
        ></div>
      </div>
    )
  );
};

const AlertDialogContent = forwardRef(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "relative z-50 w-full max-w-[400px] rounded-2xl bg-white",
        "animate-zoom-in duration-200",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  ),
);
AlertDialogContent.displayName = "AlertDialogContent";

const AlertDialogHeader = ({ className, ...props }) => (
  <div
    className={cn(
      "flex flex-col space-y-2 text-center sm:text-left",
      className,
    )}
    {...props}
  />
);
AlertDialogHeader.displayName = "AlertDialogHeader";

const AlertDialogFooter = ({ className, ...props }) => (
  <div
    className={cn(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      className,
    )}
    {...props}
  />
);
AlertDialogFooter.displayName = "AlertDialogFooter";

const AlertDialogTitle = forwardRef(({ className, ...props }, ref) => (
  <h2
    ref={ref}
    className={cn(
      "text-dark mb-6 pt-3 text-left text-2xl font-medium leading-7",
      className,
    )}
    {...props}
  />
));
AlertDialogTitle.displayName = "AlertDialogTitle";

const AlertDialogDescription = forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("", className)} {...props} />
));
AlertDialogDescription.displayName = "AlertDialogDescription";

const AlertDialogAction = forwardRef(
  ({ className, children, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "rounded bg-blue-500 px-4 py-2 font-semibold text-white hover:bg-blue-600 focus:outline-none",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  ),
);
AlertDialogAction.displayName = "AlertDialogAction";

const AlertDialogCancel = forwardRef(
  ({ className, children, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "rounded-complete border-border-bon-jour bg-alabaster absolute right-6 top-6 border p-3 text-black",
        className,
      )}
      {...props}
    >
      {children}
      <X />
    </button>
  ),
);
AlertDialogCancel.displayName = "AlertDialogCancel";

export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle
};

