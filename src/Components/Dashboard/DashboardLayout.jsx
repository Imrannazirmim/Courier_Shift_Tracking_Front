import React from "react";
import { Link, NavLink, Outlet } from "react-router";
import { BsBox2 } from "react-icons/bs";
import { GoHistory, GoHome, GoSidebarExpand } from "react-icons/go";
import { IoSettingsOutline } from "react-icons/io5";

const DashboardLayout = () => {
    return (
        <main>
            <div className="drawer lg:drawer-open">
                <input id="my-drawer-4" type="checkbox" className="drawer-toggle" />
                <div className="drawer-content">
                    {/* Navbar */}
                    <nav className="navbar w-full bg-base-300">
                        <label htmlFor="my-drawer-4" aria-label="open sidebar" className="btn btn-square btn-ghost">
                            {/* Sidebar toggle icon */}
                            <GoSidebarExpand className="my-1.5 inline-block size-4" />
                        </label>
                        <div className="px-4">ZapShift Courier</div>
                    </nav>
                    {/* Page content here */}
                    <Outlet />
                </div>

                <div className="drawer-side is-drawer-close:overflow-visible">
                    <label htmlFor="my-drawer-4" aria-label="close sidebar" className="drawer-overlay"></label>
                    <div className="flex min-h-full flex-col items-start bg-base-200 is-drawer-close:w-14 is-drawer-open:w-64">
                        {/* Sidebar content here */}
                        <ul className="menu w-full grow">
                            {/* List item */}
                            <li>
                                <NavLink
                                    to="/"
                                    className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                                    data-tip="Homepage"
                                >
                                    {/* Home icon */}
                                    <GoHome className="my-1.5 inline-block size-4" />
                                    <span className="is-drawer-close:hidden">Homepage</span>
                                </NavLink>
                            </li>

                            <li>
                                <NavLink
                                    to="/dashboard/my-parcels"
                                    className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                                    data-tip="Homepage"
                                >
                                    <BsBox2 className="my-1.5 inline-block size-4" />
                                    <span className="is-drawer-close:hidden">My Parcels</span>
                                </NavLink>
                            </li>

                             <li>
                                <NavLink
                                    to="/dashboard/payment-history"
                                    className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                                    data-tip="Homepage"
                                >
                                    <GoHistory className="my-1.5 inline-block size-4" />
                                    <span className="is-drawer-close:hidden">Payment History</span>
                                </NavLink>
                            </li>

                            {/* List item */}
                            <li>
                                <NavLink
                                    className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                                    data-tip="Settings"
                                >
                                    {/* Settings icon */}
                                    <IoSettingsOutline className="my-1.5 inline-block size-4" />
                                    <span className="is-drawer-close:hidden">Settings</span>
                                </NavLink>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default DashboardLayout;
