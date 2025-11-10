'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LogOut, Settings, User as UserIcon, LifeBuoy, Shield } from "lucide-react";
import { useUser, useDoc, useFirestore } from "@/firebase";
import { Skeleton } from "./ui/skeleton";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { doc } from "firebase/firestore";
import type { User } from "@/lib/types";
import { useMemo } from "react";


export default function UserNav() {
  const { user: authUser, loading: authLoading, signOut } = useUser();
  const firestore = useFirestore();
  const router = useRouter();

  const userDocRef = useMemo(() => {
    if (!firestore || !authUser) return null;
    return doc(firestore, 'users', authUser.uid);
  },[firestore, authUser]);
  const { data: userProfile, loading: profileLoading } = useDoc<User>(userDocRef);

  const loading = authLoading || profileLoading;

  if (loading) {
    return <Skeleton className="h-10 w-10 rounded-full" />;
  }
  
  if (!authUser) {
    return <Button onClick={() => router.push('/login')}>Log In</Button>;
  }

  const handleSignOut = async () => {
    await signOut();
    router.push('/login');
  };
  
  const userInitials = userProfile?.name?.split(' ').map(n => n[0]).join('') || userProfile?.email?.charAt(0).toUpperCase() || 'U';
  const isAdmin = userProfile?.role === 'admin' || userProfile?.role === 'superadmin';

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
          <Avatar className="h-10 w-10 border-2 border-primary/20">
            <AvatarImage src={userProfile?.photoURL || ''} alt={userProfile?.name || ''} data-ai-hint="person portrait" />
            <AvatarFallback>{userInitials}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{userProfile?.name || 'Anonymous User'}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {userProfile?.email || 'No email provided'}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <UserIcon className="mr-2 h-4 w-4" />
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Settings className="mr-2 h-4 w-4" />
            <span>Settings</span>
          </DropdownMenuItem>
           <DropdownMenuItem>
            <LifeBuoy className="mr-2 h-4 w-4" />
            <span>Support</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
         {isAdmin && (
          <>
            <DropdownMenuItem asChild>
               <Link href="/dashboard/admin">
                <Shield className="mr-2 h-4 w-4" />
                <span>Admin Dashboard</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
          </>
        )}
        <DropdownMenuItem onClick={handleSignOut}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

    
