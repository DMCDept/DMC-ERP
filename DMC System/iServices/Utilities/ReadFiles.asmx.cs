using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;

namespace DMC_System.iServices.Utilities
{
    /// <summary>
    /// Summary description for ReadFiles
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class ReadFiles : System.Web.Services.WebService
    {

        [WebMethod]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetClientSettings()
        {
            string Result = "";
            string File = "~/iSettings/Client.json";
            File = HttpContext.Current.Server.MapPath(File);
            System.IO.FileInfo fileInfo = new System.IO.FileInfo(File);

            if (!fileInfo.Exists)
                throw new System.IO.FileNotFoundException("This file was not found. " + "~/iSettings/Client.json");
            else
            {
                Result = System.IO.File.ReadAllText(File);
            }

            return Result;
        }
    }
}
