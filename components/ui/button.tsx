import React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] disabled:pointer-events-none disabled:opacity-45 cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]/30 shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-[#1D1D1F] text-white hover:bg-[#2C2C2E] shadow-xs',
        accent: 'bg-[#F4B400] text-[#1D1D1F] hover:bg-[#d99b00] font-bold',
        outline:
          'border border-black/[0.12] bg-white text-[#1D1D1F] hover:bg-[#F5F5F7] hover:border-black/[0.2]',
        secondary: 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E8E8ED]',
        ghost: 'text-[#1D1D1F] hover:bg-black/[0.05]',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-lg px-3.5 text-xs',
        lg: 'h-11 rounded-lg px-6 text-sm',
        icon: 'h-9 w-9',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

export const Button: React.FC<ButtonProps> = ({
  className,
  variant,
  size,
  asChild = false,
  ...props
}) => {
  const Component = asChild ? Slot : 'button';
  return <Component className={cn(buttonVariants({ variant, size, className }))} {...props} />;
};
