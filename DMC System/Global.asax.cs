using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Routing;
using System.Web.Security;
using System.Web.SessionState;

namespace DMC_System
{
    public class Global : System.Web.HttpApplication
    {

        protected void Application_Start(object sender, EventArgs e)
        {
            RouteTable.Routes.MapPageRoute("OpenModule", "{Module}", "~/Default.aspx");
            RouteTable.Routes.MapPageRoute("OpenModuleForm", "{Module}/{Form}", "~/Default.aspx");
            RouteTable.Routes.MapPageRoute("OpenModuleFormLang", "{Module}/{Form}/{Lang}", "~/Default.aspx");
            RouteTable.Routes.MapPageRoute("OpenModuleFormLang1", "{Module}/{Form}/{Lang}/{Param1}", "~/Default.aspx");
            RouteTable.Routes.MapPageRoute("OpenModuleFormLang2", "{Module}/{Form}/{Lang}/{Param1}/{Param2}", "~/Default.aspx");
            RouteTable.Routes.MapPageRoute("OpenModuleFormLang3", "{Module}/{Form}/{Lang}/{Param1}/{Param2}/{Param3}", "~/Default.aspx");
            RouteTable.Routes.MapPageRoute("OpenModuleFormLang4", "{Module}/{Form}/{Lang}/{Param1}/{Param2}/{Param3}/{Param4}", "~/Default.aspx");
        }

        protected void Session_Start(object sender, EventArgs e)
        {

        }

        protected void Application_BeginRequest(object sender, EventArgs e)
        {

        }

        protected void Application_AuthenticateRequest(object sender, EventArgs e)
        {

        }

        protected void Application_Error(object sender, EventArgs e)
        {

        }

        protected void Session_End(object sender, EventArgs e)
        {

        }

        protected void Application_End(object sender, EventArgs e)
        {

        }
    }
}