import { authClient } from "@/lib/auth-client";
import { Avatar, AvatarImage } from "@radix-ui/react-avatar";
import { GeneratedAvatar } from "@/components/generated-avatar";
import { ChevronDownIcon, CreditCardIcon, LogOutIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";


export const DashboardUserButton = () => {
  const router = useRouter();
  const isMobile = useIsMobile();
  const { data, isPending } = authClient.useSession();
  
  // For debugging purposes
  console.log("Session data:", data);

  const onLogout = () => {
    authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/sign-in");
        },
      },
    });
  };
  
  // Show a placeholder button if the session is pending or user data is not available
  if (isPending) {
    return (
      <div className="rounded-3xl p-3 w-full flex items-center justify-between bg-white/10 ring-1 ring-white/15 backdrop-blur hover:bg-white/15 transition-colors overflow-hidden gap-x-2 text-left">
        <div className="animate-pulse bg-white/10 h-9 w-9 rounded-full"></div>
        <div className="flex flex-col gap-0.5 text-left overflow-hidden flex-1 min-w-0">
          <div className="animate-pulse bg-white/10 h-4 w-3/4 rounded"></div>
          <div className="animate-pulse bg-white/10 h-3 w-1/2 rounded"></div>
        </div>
        <div className="animate-pulse bg-white/10 h-4 w-4 rounded"></div>
      </div>
    );
  }
  
  // Fallback for when user data is not available
  if (!data?.user) {
    return (
      <button 
        onClick={() => router.push('/sign-in')} 
        className="rounded-3xl p-3 w-full flex items-center justify-between bg-white/10 ring-1 ring-white/15 backdrop-blur hover:bg-white/15 transition-colors overflow-hidden gap-x-2 text-left"
      >
        <div className="bg-white/10 h-9 w-9 rounded-full flex items-center justify-center">
          <span className="text-xs">?</span>
        </div>
        <div className="flex flex-col gap-0.5 text-left overflow-hidden flex-1 min-w-0">
          <p className="text-sm truncate w-full">Sign In</p>
          <p className="text-xs truncate w-full">Not logged in</p>
        </div>
        <ChevronDownIcon className="size-4 shrink-0" />
      </button>
    );
  }
  if (isMobile) {
    return (
      <Drawer>
        <DrawerTrigger asChild>
          <button className="rounded-3xl p-3 w-full flex items-center justify-between bg-white/10 ring-1 ring-white/15 backdrop-blur hover:bg-white/15 transition-colors overflow-hidden gap-x-2 text-left">
            {data.user.image ? (
              <Avatar>
                <AvatarImage src={data.user.image} />
              </Avatar>
            ) : (
              <GeneratedAvatar
                seed={data.user.name}
                //variant="initials"
                variant="botttsNeutral"
                className="size-10 shrink-0 rounded-2xl ring-2 ring-white/25"
              />
            )}
            <div className="flex flex-col gap-0.5 text-left overflow-hidden flex-1 min-w-0">
              <p className="text-sm font-semibold truncate w-full">{data.user.name}</p>
              <p className="text-xs truncate w-full text-emerald-100/70">{data.user.email}</p>
            </div>
            <ChevronDownIcon className="size-4 shrink-0" />
          </button>
        </DrawerTrigger>
        <DrawerContent>
            <DrawerHeader>
                <DrawerTitle>{data.user.name}</DrawerTitle>
                <DrawerDescription>{data.user.email}</DrawerDescription>
            </DrawerHeader>
            <DrawerFooter className="flex flex-col gap-2">
                <Button variant="outline"
                onClick={()=>authClient.customer.portal()}>
                    <CreditCardIcon className="size-4 mr-2"/>
                    Billing
                </Button>
                <Button variant="outline"
                onClick={onLogout}>
                    <LogOutIcon className="size-4 mr-2"/>
                    Logout
                </Button>
            </DrawerFooter>
        </DrawerContent>
      </Drawer>
    );
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="rounded-3xl p-3 w-full flex items-center justify-between bg-white/10 ring-1 ring-white/15 backdrop-blur hover:bg-white/15 transition-colors overflow-hidden gap-x-2 text-left">
          {data.user.image ? (
            <Avatar>
              <AvatarImage src={data.user.image} />
            </Avatar>
          ) : (
            <GeneratedAvatar
              seed={data.user.name}
              //variant="initials"
              variant="botttsNeutral"
              className="size-10 shrink-0 rounded-2xl ring-2 ring-white/25"
            />
          )}
          <div className="flex flex-col gap-0.5 text-left overflow-hidden flex-1 min-w-0">
            <p className="text-sm font-semibold truncate w-full">{data.user.name}</p>
            <p className="text-xs truncate w-full text-emerald-100/70">{data.user.email}</p>
          </div>
          <ChevronDownIcon className="size-4 shrink-0" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" side="right" className="w-72 z-50">
        <DropdownMenuLabel>
          <div className="flex flex-col gap-1 overflow-hidden">
            <span className="block font-medium truncate">{data.user.name}</span>
            <span className="block text-sm font-normal text-muted-foreground truncate">
              {data.user.email}
            </span>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => authClient.customer.portal()} className="cursor-pointer flex items-center justify-between">
          Billing
          <CreditCardIcon className="size-4" />
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={onLogout}
          className="cursor-pointer flex items-center justify-between"
        >
          Logout
          <LogOutIcon className="size-4" />
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};