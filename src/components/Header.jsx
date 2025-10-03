import { Link, useNavigate } from 'react-router-dom'
import { Button } from './ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@radix-ui/react-dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@radix-ui/react-avatar';
import { LinkIcon, LogOut } from 'lucide-react';
import { UrlState } from '@/context';
import { logout } from '@/db/apiAuth';
import useFetch from '@/hooks/useFetch';
import { BarLoader } from 'react-spinners';

const Header = () => {
  const {loading, fn: fnLogout} = useFetch(logout);
  const navigate = useNavigate();
  const {user, fetchUser} = UrlState();
  return (<>
    <nav className='py-4 flex justify-between items-center'>
      <Link to='/'>
        <img src='/logo.png' className='h-16 pl-15' alt='Trimrr Logo' />
      </Link>
      <div> {!user ?
        <Button onClick={() => navigate('/auth')}>Login</Button> : (
          <DropdownMenu>
            <DropdownMenuTrigger className="w-8 rounded-full overflow-hidden">
              <Avatar>
                <AvatarImage className='relative flex size-8 shrink-0 overflow-hidden rounded-full object-contain' src={user?.user_metadata?.profile_pic} />
                <AvatarFallback>AN</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel className='py-1 flex justify-center'>{user?.user_metadata?.name}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className='flex justify-center'>
                <Link to='/dashboard' className='flex'>
                  <LinkIcon className='mr-2 my-1.5 px-0 h-4 w-4' />
                  My Links
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem className='text-red-400 flex justify-center'
                onClick={() => {
                  fnLogout().then(() => {
                    fetchUser();
                    navigate("/");
                  });
                }}>
                <LogOut className='mr-2 my-1.5 h-4 w-4' />
                <span>Logout</span>

              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )
      }

      </div>
    </nav>
    {loading && <BarLoader className="mb-4" width={"100%"} color="#36d7b7" />}
  </>
  )
}

export default Header