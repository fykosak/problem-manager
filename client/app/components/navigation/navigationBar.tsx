import { FileQuestion, Menu, Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from 'react-oidc-context';
import { NavLink } from 'react-router';

import { Button } from '@client/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '@client/components/ui/dropdown-menu';
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from '@client/components/ui/tooltip';
import { useTheme } from '@client/hooks/themeProvider';

import Logo from '../ui/logo';
import NavLinkItem from './navLinkItem';

/**
 * Sync the dropdown content width to the trigger width by exposed variable.
 * `lg:w-auto` restores the natural content width on desktop.
 */
export const navigationDropdownContentClassName =
	'w-[var(--radix-dropdown-menu-trigger-width)] lg:w-auto';

export default function NavigationBar({
	links,
	children,
}: {
	links: {
		name: string;
		link: string;
	}[];
	children?: React.ReactNode;
}) {
	const [navHidden, setNavHidden] = useState(true);
	const { setTheme } = useTheme();
	const auth = useAuth();

	function switchVisible() {
		setNavHidden(!navHidden);
	}

	return (
		<div className="w-full bg-sidebar">
			<div className="container mx-auto px-4 py-3 sm:px-6 lg:px-8 m-auto h-full">
				<nav className="flex items-center justify-between flex-wrap lg:space-x-2 h-full">
					<NavLink to="/">
						<Logo className="h-[2.5rem] me-2" />
					</NavLink>
					<Button
						className="lg:hidden"
						onClick={switchVisible}
						variant="outline"
					>
						<Menu />
					</Button>

					<div
						className={
							(navHidden ? 'hidden' : 'flex') +
							' flex-col gap-2 lg:flex lg:flex-row lg:gap-0 basis-full lg:basis-auto grow justify-between'
						}
					>
						<div
							className={
								(navHidden ? 'hidden' : 'flex') +
								' lg:flex flex-col items-start gap-2 lg:flex-row w-full lg:w-auto lg:items-center'
							}
						>
							{links.map((link) => (
								<NavLinkItem
									onClick={() => setNavHidden(true)}
									key={link.link}
									to={link.link}
									name={link.name}
								/>
							))}
						</div>
						<div
							className={
								(navHidden ? 'hidden' : 'flex') +
								' lg:flex flex-col items-start gap-2 lg:flex-row w-full lg:w-auto lg:items-center'
							}
						>
							{children}
							<DropdownMenu>
								<DropdownMenuTrigger asChild>
									<Button
										variant="ghost"
										className="w-full justify-start lg:w-auto lg:justify-center"
									>
										{auth.user?.profile.name}
									</Button>
								</DropdownMenuTrigger>
								<DropdownMenuContent
									align="start"
									className={
										navigationDropdownContentClassName
									}
								>
									<DropdownMenuItem asChild>
										<NavLink to="/user/api-keys">
											API klíče
										</NavLink>
									</DropdownMenuItem>
									<DropdownMenuItem
										onClick={() => void auth.removeUser()}
									>
										Odhlásit se
									</DropdownMenuItem>
								</DropdownMenuContent>
							</DropdownMenu>

							<DropdownMenu>
								<DropdownMenuTrigger asChild>
									<Button
										variant="ghost"
										size="icon"
										className="w-full justify-start px-4 lg:w-9 lg:justify-center lg:px-0"
									>
										<span className="relative size-4 shrink-0">
											<Sun className="absolute inset-0 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
											<Moon className="absolute inset-0 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
										</span>
										<span className="lg:sr-only">
											Vzhled
										</span>
									</Button>
								</DropdownMenuTrigger>
								<DropdownMenuContent
									align="start"
									className={
										navigationDropdownContentClassName
									}
								>
									<DropdownMenuItem
										onClick={() => setTheme('light')}
									>
										Světlý
									</DropdownMenuItem>
									<DropdownMenuItem
										onClick={() => setTheme('dark')}
									>
										Tmavý
									</DropdownMenuItem>
									<DropdownMenuItem
										onClick={() => setTheme('system')}
									>
										Automaticky
									</DropdownMenuItem>
								</DropdownMenuContent>
							</DropdownMenu>
							<TooltipProvider>
								<Tooltip>
									<TooltipTrigger asChild>
										<Button
											variant="ghost"
											size="icon"
											asChild
											className="w-full justify-start px-4 lg:w-9 lg:justify-center lg:px-0"
										>
											<NavLink to="/how-to">
												<FileQuestion />
												<span className="lg:sr-only">
													Návody
												</span>
											</NavLink>
										</Button>
									</TooltipTrigger>
									<TooltipContent>Návody</TooltipContent>
								</Tooltip>
							</TooltipProvider>
						</div>
					</div>
				</nav>
			</div>
		</div>
	);
}
