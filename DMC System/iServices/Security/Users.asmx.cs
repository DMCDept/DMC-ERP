using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using iCore.Encryption.String;
using System.Web.Script.Serialization;
using DMC_System.iServices.Core.HrE.HR.Att;
using System.Linq.Expressions;

namespace DMC_System.iServices.Security
{
    /// <summary>
    /// Summary description for Users
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Users : System.Web.Services.WebService
    {

        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;



        public Users()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string aspnet_Users_Qry(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            //#region Paramater
            System.Int32 iAffectedRowsNo = 0;
            //System.Guid? iSession = null;
            //System.String iLang = this.LanguageCode;
            //System.Int32? iProcess = null;

            System.String name = null;
            if (Data[0].Length != 0)
                name = Data[0];


            System.String IsApproved = null;
            if (Data[1].Length != 0)
                IsApproved = Data[1];

            System.String IsLockedOut = null;
            if (Data[2].Length != 0)
                IsLockedOut = Data[2];

            System.String IsOnline = null;
            if (Data[3].Length != 0)
                IsOnline = Data[3];

            //System.Guid? YearQID = null;
            //if (Data[0] != null && Data[0].Length != 0)
            //    YearQID = new Guid(Data[0]);

            //System.Guid? PeriodQID = null;
            //if (Data[1] != null && Data[1].Length != 0)
            //    PeriodQID = new Guid(Data[1]);

            //System.Int32? SlipSID = null;
            //if (Data[2] != null && Data[2].Length != 0)
            //    SlipSID = Convert.ToInt32(Data[2]);

            //System.Guid? EmployeeQID = null;
            //if (Data[3] != null && Data[3].Length != 0)
            //    EmployeeQID = new Guid(Data[3]);

            //System.Int32? SID = null;
            //if (Data[4] != null && Data[4].Length != 0)
            //    SID = Convert.ToInt32(Data[4]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            //System.String Top = null;
            //if (Data[3] != null && Data[3].Length != 0)
            //    Top = Data[3];

            //System.String Where = null;
            //if (Data[4] != null && Data[4].Length != 0)
            //    Where = Data[4];


            System.String Keyword = null;
            if (Data[4] != null && Data[4].Length != 0)
                Keyword = Data[4];


            //System.String Order = null;
            //if (Data[6] != null && Data[6].Length != 0)
            //    Order = Data[6];


            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }
            //#endregion
            MembershipUserCollection userCollection;

            #region GetAllUsers
            try
            {
                #region GetAllUsers  
                userCollection = Membership.GetAllUsers();

                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            JavaScriptSerializer Js = new JavaScriptSerializer();

            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (MembershipUser user in userCollection)
            {
                if (IsApproved != "All")
                    if (IsApproved == "IsApproved" && !user.IsApproved)
                        continue;
                    else if (IsApproved == "NotApproved" && user.IsApproved)
                        continue;

                if (IsOnline != "All")
                    if (IsOnline == "IsOnline" && !user.IsOnline)
                        continue;
                    else if (IsOnline == "NotOnline" && user.IsOnline)
                        continue;

                if (IsLockedOut != "All")
                    if (IsLockedOut == "IsLockedOut" && !user.IsLockedOut)
                        continue;
                    else if (IsLockedOut == "NotLockedOut" && user.IsLockedOut)
                        continue;


                if (Keyword != null &&
                    !user.UserName.ToLower().Contains(Keyword.ToLower()) &&
                    !user.Email.ToLower().Contains(Keyword.ToLower()))
                    continue;


                row = new Dictionary<string, string>();
                row.Add("UserName", user.UserName);
                row.Add("PasswordQuestion", user.PasswordQuestion);
                row.Add("Email", user.Email);
                row.Add("IsApproved", user.IsApproved.ToString());
                row.Add("IsLockedOut", user.IsLockedOut.ToString());
                row.Add("IsOnline", user.IsOnline.ToString());
                row.Add("ProviderName", user.ProviderName);
                row.Add("Comment", user.Comment);

                row.Add("LastActivityDate", user.LastActivityDate.ToString("yyyy-MM-dd hh:mm:ss"));
                row.Add("LastLockoutDate", user.LastLockoutDate.ToString("yyyy-MM-dd hh:mm:ss"));
                row.Add("LastLoginDate", user.LastLoginDate.ToString("yyyy-MM-dd hh:mm:ss"));
                row.Add("CreationDate", user.CreationDate.ToString("yyyy-MM-dd hh:mm:ss"));
                row.Add("LastPasswordChangedDate", user.LastPasswordChangedDate.ToString("yyyy-MM-dd hh:mm:ss"));



                rows.Add(row);

            }
            #endregion


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string aspnet_Details_Qry(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            //#region Paramater
            System.Int32 iAffectedRowsNo = 0;
            //System.Guid? iSession = null;
            //System.String iLang = this.LanguageCode;
            //System.Int32? iProcess = null;

            System.String name = null;
            if (Data[0].Length != 0)
                name = Data[0];


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;





            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }
            //#endregion
            MembershipUserCollection userCollection;

            #region GetAllUsers
            try
            {
                #region GetAllUsers  
                userCollection = Membership.GetAllUsers();

                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            JavaScriptSerializer Js = new JavaScriptSerializer();

            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            MembershipUser Current = System.Web.Security.Membership.GetUser(name);


            row = new Dictionary<string, string>();
            row.Add("UserName", Current.UserName);
            row.Add("PasswordQuestion", Current.PasswordQuestion);
            row.Add("Email", Current.Email);
            row.Add("ProviderName", Current.ProviderName);
            row.Add("Comment", Current.Comment);

            row.Add("LastLockoutDate", Current.LastLockoutDate.ToString());
            row.Add("LastLoginDate", Current.LastLoginDate.ToString());
            row.Add("CreationDate", Current.CreationDate.ToString());
            row.Add("LastPasswordChangedDate", Current.LastPasswordChangedDate.ToString());



            rows.Add(row);


            #endregion


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string aspnet_IsApproved_Upd(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            System.String name = null;
            if (Data[0].Length != 0)
                name = Data[0];

            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;



            MembershipUser Current = System.Web.Security.Membership.GetUser(name);

            Current.IsApproved = !Current.IsApproved;


            Membership.UpdateUser(Current);

            return result;
        }



        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string aspnet_IsLockedOut_Upd(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            System.String name = null;
            if (Data[0].Length != 0)
                name = Data[0];

            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;



            MembershipUser Current = System.Web.Security.Membership.GetUser(name);


            if (Current.IsLockedOut)
                Current.UnlockUser();
            else
            {
                string hallmark = DMC_System.Properties.Settings.Default.Hallmark;
                iCode.Membership membership = new iCode.Membership(hallmark);
                membership.IsLockedOut_Upd(true, name);
            }



            return result;
        }



        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string aspnet_Password_Upd(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            System.String name = null;
            if (Data[0].Length != 0)
                name = Data[0];

            System.String NewPassword = null;
            if (Data[1].Length != 1)
                NewPassword = Data[1];

            System.String ReNewPassword = null;
            if (Data[2].Length != 2)
                ReNewPassword = Data[2];

            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;



            MembershipUser Current = System.Web.Security.Membership.GetUser(name);

            if (NewPassword != ReNewPassword)
            {
                iMessageText = "Passwords Are Not Matched. Please re-enter and try again.";
                result = "{\"iClass\":\"Failed\", \"iMessage\":\"" + iMessageText + "\",\n";

                return result;
            }
            else
            {
                Current.ChangePassword(Current.ResetPassword(), NewPassword);
            }

            iMessageText = "Passwords Has been reset successfully.";
            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            return result;
        }

    }



}
