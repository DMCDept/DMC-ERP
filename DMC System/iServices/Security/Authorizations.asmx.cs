using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;


namespace DMC_System.iServices.Security
{
    /// <summary>
    /// Summary description for Authorizations
    /// </summary>
    [WebService(Namespace = "~/iServices/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Authorizations : System.Web.Services.WebService
    {

        [WebMethod]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string AuthenticateUser(string[] Credential, string UserName, string Password, bool RememberMe)
        {
            string result = "";
            #region
            string MachineName = HttpContext.Current.Server.MachineName;
            string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();
            
            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark);
            
            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
            ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
            
            #endregion

            string msg = "Invalid Username or Password...";

            bool Valid = false;

            try
            {
                Valid = Membership.ValidateUser(UserName, Password);
            }
            catch(Exception e)
            {
                msg = e.Message;
            }

            if (Valid)
            {
                if(RememberMe)
                    FormsAuthentication.SetAuthCookie(UserName, RememberMe);

                msg = "User logged-in successfully...";
                result = "{\"iClass\":\"Success\", \"iMessage\":\"" + msg + "\"}";
            }
            else
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + msg + "\"}";
            }

            return result;
        }


        [WebMethod]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string LogOut()
        {
            string result = "Error when sign out.";
            FormsAuthentication.SignOut();
            result = "Successful...";
            return result;
        }


        [WebMethod]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetUserName()
        {
            string name = HttpContext.Current.User.Identity.Name;
            return name == null || name == "" ? "anonymouse" : name;
        }
    }
}
