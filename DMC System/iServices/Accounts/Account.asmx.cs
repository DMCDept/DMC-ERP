using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;


namespace DMC_System.iServices.Accounts
{
    /// <summary>
    /// Summary description for Credential
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Account : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Account()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetAccounts(string[] Credential)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }

            string UserName = "anonymouse";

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
            catch(Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion

            HttpContext.Current.Session["iAcc"] = null;

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            System.Guid? iQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Top = null;
            System.String Where = "[iQID] IN (SELECT [AccountQID] FROM [iAcc].[Account_Users] WHERE [IsActive] = 1 AND [UserName] = '" + UserName + "')";
            System.String Keyword = null;
            System.String Order = "Order By [iUID] ASC";

            iCore.Account.iAcc_Accounts acc_Accounts = new iCore.Account.iAcc_Accounts(Hallmark);

            try
            {
                acc_Accounts.iAcc_Accounts_Sp_Qry(ref iAffectedRowsNo,
                                        iSession,
                                        iLang,
                                        ref iProcess,
                                        iQID,
                                        iUser,
                                        ref iMessage,
                                        ref iMessageText,
                                        Top,
                                        Where,
                                        Keyword,
                                        Order);

                if(iMessageText == null || iMessageText.Trim() == "")
                {
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
                }
                
            }
            catch(Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\""+ e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in acc_Accounts.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in acc_Accounts.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }

            

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows); 
            result += "\n}";

            return result;
        }

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "iQID": result = true; break;
                case "iUID": result = true; break;
                case "Name": result = true; break;
                case "FullName": result = true; break;
                case "iQName": result = true; break;
                case "ZoneQID": result = false; break;
                case "CountryQID": result = false; break;
                case "NationalityQID": result = false; break;
                case "ContactQID": result = false; break;
                case "LogoURL": result = true; break;
                case "NatureQID": result = false; break;
                case "BusinessQID": result = false; break;
                case "TypeQID": result = false; break;
                case "IndustryQID": result = false; break;
                case "SpecialtiesQID": result = false; break;
                case "Status": result = false; break;
                case "LocalCurrencyQID": result = false; break;
                case "TimeZoneID": result = false; break;
                case "WorkerCount": result = false; break;
                case "FoundedYear": result = false; break;
                case "FiscalYearEnd": result = false; break;
                case "Information": result = true; break;
                case "Tags": result = true; break;
                case "Revenue": result = false; break;
                case "RevenueCurrencyQID": result = false; break;
                case "IsActive": result = true; break;
                case "IsApproved": result = true; break;
                case "IsLockedOut": result = true; break;
                case "iDeleted": result = false; break;
                case "iEntry": result = false; break;
                case "iEntryTime": result = false; break;
                case "iEntrySystem": result = false; break;
                case "iEntryDevice": result = false; break;
                case "iModify": result = false; break;
                case "iModifyTime": result = false; break;
                case "iModifySystem": result = false; break;
                case "iModifyDevice": result = false; break;
                case "iLangiUID": result = true; break;
                case "iLangName": result = true; break;
                case "iLangFullName": result = true; break;
                case "iLangiQName": result = true; break;
                case "iLangLogoURL": result = true; break;
                case "iLangInformation": result = true; break;
                case "iLangTags": result = true; break;
                default: result = false; break;
            }
            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string Select(string[] Credential, Guid? iQID)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }

            string UserName = "anonymouse";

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

            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            //System.Guid? iQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Top = null;
            System.String Where = "[iQID] IN (SELECT [AccountQID] FROM [iAcc].[Account_Users] WHERE [IsActive] = 1 AND [UserName] = '" + UserName + "')";
            System.String Keyword = null;
            System.String Order = "Order By [iUID] ASC";

            iCore.Account.iAcc_Accounts acc_Accounts = new iCore.Account.iAcc_Accounts(Hallmark);

            try
            {
                acc_Accounts.iAcc_Accounts_Sp_Qry(ref iAffectedRowsNo,
                                        iSession,
                                        iLang,
                                        ref iProcess,
                                        iQID,
                                        iUser,
                                        ref iMessage,
                                        ref iMessageText,
                                        Top,
                                        Where,
                                        Keyword,
                                        Order);

                if (iMessageText == null || iMessageText.Trim() == "")
                {
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
                }

            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            if (acc_Accounts.Rows.Count == 1)
            {
                result = "{\"iClass\":\"Success\", \"iMessage\":\"Please wait, system opening in progress...\"}";
                HttpContext.Current.Session["iAcc"] = acc_Accounts.Rows[0];
            }
            else
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Number of selected account does not equal one(1).\"}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetSelected(string[] Credential)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }

            string UserName = "anonymouse";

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


            if(HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Please select account\", \"iURL\":\"/Admin\"}";
                return result;
            }

            System.Data.DataRow dr;
            try
            {
                dr = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in dr.Table.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);

            string AccountName = dr["iLangName"].ToString();

            result = "{\"iClass\":\"Success\", \"iMessage\":\"Selected account is " + AccountName + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }

    }

}
