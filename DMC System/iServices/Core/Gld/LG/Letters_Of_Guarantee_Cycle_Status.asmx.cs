using System;
using System.Collections.Generic;
using System.Linq;
using System.ServiceModel.Web;
using System.Web;
using System.Web.Script.Serialization;
using System.Web.Script.Services;
using System.Web.Services;

namespace DMC_System.iServices.Core.Gld.LG
{
    /// <summary>
    /// Summary description for Letters_Of_Guarantee_Cycle_Status
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Letters_Of_Guarantee_Cycle_Status : System.Web.Services.WebService
    {

        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Letters_Of_Guarantee_Cycle_Status()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "CycleQID": result = true; break;
                case "StatusID": result = true; break;
                case "iUID": result = true; break;
                case "Name": result = true; break;
                case "HasValue": result = true; break;
                case "AccountantQID": result = true; break;
                case "IsEnabled": result = true; break;
                case "Sequence": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetOrigin(string[] Credential, string[] Data)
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
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            #region Paramater

            System.Guid? CycleQID = null;
            if (Data[0].Length != 0)
                CycleQID = new Guid(Data[0]);

            System.Int32? StatusID = null;
            if (Data[1].Length != 0)
                StatusID = Convert.ToInt32(Data[1]);

            System.Guid? AccountantQID = null;
            if (Data[2].Length != 0)
                AccountantQID = new Guid(Data[2]);

            System.Guid? iAccountQID = null;
            if (Data[3].Length != 0)
                iAccountQID = new Guid(Data[3]);

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion
            iCore.Gld.LG.iGld_Letters_Of_Guarantee_Cycle_Status LG_Cycle_Status = new iCore.Gld.LG.iGld_Letters_Of_Guarantee_Cycle_Status(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;
            try
            {
                dataTable = LG_Cycle_Status.GetOrigin(
                CycleQID,
                StatusID,
                AccountantQID,
                iAccountQID);
                iMessageText = "Number of effected rows is " + dataTable.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in dataTable.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in dataTable.Columns)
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

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetView(string[] Credential, string[] Data)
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
            #endregion

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            #region Paramater

            System.Guid? CycleQID = null;
            if (Data[0].Length != 0)
                CycleQID = new Guid(Data[0]);

            System.Int32? StatusID = null;
            if (Data[1].Length != 0)
                StatusID = Convert.ToInt32(Data[1]);

            System.Guid? AccountantQID = null;
            if (Data[2].Length != 0)
                AccountantQID = new Guid(Data[2]);

            System.Guid? iAccountQID = null;
            if (Data[3].Length != 0)
                iAccountQID = new Guid(Data[3]);

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion
            iCore.Gld.LG.iGld_Letters_Of_Guarantee_Cycle_Status LG_Cycle_Status = new iCore.Gld.LG.iGld_Letters_Of_Guarantee_Cycle_Status(Hallmark);
            string iMessageText = "";
            System.Data.DataTable dataTable = null;
            
            try
            {
                dataTable = LG_Cycle_Status.GetView(CycleQID,
                    StatusID,
                    AccountantQID,
                    iAccountQID);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in dataTable.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in dataTable.Columns)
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

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Letters_Of_Guarantee_Cycle_Status_Ins(string[] Credential, string[] Data)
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
            #endregion

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? CycleQID = null;
            if (Data[0].Length != 0)
                CycleQID = new Guid(Data[0]);


            System.Int32? StatusID = null;
            if (Data[1].Length != 0)
                StatusID = Convert.ToInt32(Data[1]);

            System.String iUID = null;
            if (Data[2].Length != 0)
                iUID = Data[2];


            System.String Name = null;
            if (Data[3].Length != 0)
                Name = Data[3];

            System.Boolean? HasValue = null;
            if (Data[4].Length != 0)
                HasValue = Convert.ToBoolean(Data[4]);

            System.Guid? AccountantQID = null;
            if (Data[5] == null)
                AccountantQID = new Guid(Data[5]);

            System.Boolean? IsEnabled = null;
            if (Data[6].Length != 0)
                IsEnabled = Convert.ToBoolean(Data[6]);

            System.Int32? Sequence = null;
            if (Data[7].Length != 0)
                Sequence = Convert.ToInt32(Data[7]);

            System.Guid? iAccountQID = null;
            if (Data[8].Length != 0)
                iAccountQID = new Guid(Data[8]);

            System.String iEntry = null;
            if (Data[9].Length != 0)
                iEntry = Data[9];

            System.DateTime? iEntryTime = null;
            if (Data[10].Length != 0)
                iEntryTime = Convert.ToDateTime(Data[10]);

            System.String iEntrySystem = null;
            if (Data[11].Length != 0)
                iEntrySystem = Data[11];

            System.String iEntryDevice = null;
            if (Data[12].Length != 0)
                iEntryDevice = Data[12];

            System.String iUser = null;
            if (Data[13].Length != 0)
                iUser = Data[13];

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
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion
            iCore.Gld.LG.iGld_Letters_Of_Guarantee_Cycle_Status GL_Cycle_Status = new iCore.Gld.LG.iGld_Letters_Of_Guarantee_Cycle_Status(Hallmark);

            try
            {
                GL_Cycle_Status.iGld_Letters_Of_Guarantee_Cycle_Status_Sp_Ins(
                    iSession,
                    iLang,
                    ref iProcess,
                    CycleQID,
                    StatusID,
                    iUID,
                    Name,
                    HasValue,
                    AccountantQID,
                    IsEnabled,
                    Sequence,
                    iAccountQID,
                    iEntry,
                    iEntryTime,
                    iEntrySystem,
                    iEntryDevice,
                    iUser,
                    ref iMessage,
                    ref iMessageText);
                iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }
            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iGld_LG_Cycle_Status_Qry(CycleQID);
            result += "\n}";
            return result;
        }
        string Get_iGld_LG_Cycle_Status_Qry(System.Guid? CycleQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            
            System.Int32? StatusID = null;
            System.Guid? AccountantQID = null;
            System.Guid? iAccountQID = null;
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Top = null;
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion
            iCore.Gld.LG.iGld_Letters_Of_Guarantee_Cycle_Status LG_Cycle_Status = new iCore.Gld.LG.iGld_Letters_Of_Guarantee_Cycle_Status(Hallmark);

            try
            {
                LG_Cycle_Status.iGld_Letters_Of_Guarantee_Cycle_Status_Sp_Qry(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    CycleQID,
                    StatusID,
                    AccountantQID,
                    iAccountQID,
                    iUser,
                    ref iMessage,
                    ref iMessageText,
                    Top,
                    Where,
                    Keyword,
                    Order);
            }
            catch(Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in LG_Cycle_Status.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in LG_Cycle_Status.Columns)
                {
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            result += Js.Serialize(rows);
            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Letters_Of_Guarantee_Cycle_Status_upd(string[] Credential, string[] Data)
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
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            #region Paramater
            // System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? CycleQID = null;
            if (Data[21].Length != 0)
                CycleQID = new Guid(Data[21]);

            System.Guid? CycleQIDOld = null;
            if (Data[21].Length != 0)
                CycleQIDOld = new Guid(Data[21]);


            System.Int32? StatusID = null;
            if (Data[22].Length != 0)
                StatusID = Convert.ToInt32(Data[22]);


            System.Int32? StatusIDOld = null;
            if (Data[22].Length != 0)
                StatusIDOld = Convert.ToInt32(Data[22]);

            System.String iUID = null;
            if (Data[2].Length != 0)
                iUID = Data[2];

            System.String Name = null;
            if (Data[0].Length != 0)
                Name = Data[0];

            System.Boolean? HasValue = null;
            if (Data[1].Length != 0)
                HasValue = Convert.ToBoolean(Data[1]);

            System.Guid? AccountantQID = null;
            if (Data[4].Length != 0)
                AccountantQID = new Guid(Data[4]);

            System.Boolean? IsEnabled = null;
            if (Data[5].Length != 0)
                IsEnabled = Convert.ToBoolean(Data[5]);

            System.Int32? Sequence = null;
            if (Data[6] == null)
                Sequence = Convert.ToInt32(Data[6]);

           
            System.Guid? iAccountQID = null;
            if (Data[27].Length != 0)
                iAccountQID = new Guid(Data[27]);

            System.String iModify = null;
            if (Data[28].Length != 0)
                iModify = Data[28];

            System.DateTime? iModifyTime = null;
            if (Data[29].Length != 0)
                iModifyTime = Convert.ToDateTime(Data[29]);

            System.String iModifySystem = null;
            if (Data[30].Length != 0)
                iModifySystem = Data[30];

            System.String iModifyDevice = null;
            if (Data[31].Length != 0)
                iModifyDevice = Data[31];

            System.String iUser = null;
            if (Data[32].Length != 0)
                iUser = Data[32];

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
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion
            iCore.Gld.LG.iGld_Letters_Of_Guarantee_Cycle_Status LG_Cycle_Status = new iCore.Gld.LG.iGld_Letters_Of_Guarantee_Cycle_Status(Hallmark);
            try
            {
                LG_Cycle_Status.iGld_Letters_Of_Guarantee_Cycle_Status_Sp_Upd(
               iSession,
               iLang,
               ref iProcess,
               CycleQID,
               CycleQIDOld,
               StatusID,
               StatusIDOld,
               iUID,
               Name,
               HasValue,
               AccountantQID,
               IsEnabled,
               Sequence,
               iAccountQID,
               iModify,
               iModifyTime,
               iModifySystem,
               iModifyDevice,
               iUser,
               ref iMessage,
               ref iMessageText);
                iMessageText = "Number of effected rows is " + LG_Cycle_Status.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in LG_Cycle_Status.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in LG_Cycle_Status.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iGld_LG_Cycle_Status_Qry(CycleQID);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Letters_Of_Guarantee_Cycle_Status_del(string[] Credential, string[] Data)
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
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            #region Paramater

            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? CycleQID = null;
            if (Data[0].Length != 0)
                CycleQID = new Guid(Data[0]);
            
            System.Int32? StatusID = null;
                if (Data[1].Length != 0)
                StatusID = Convert.ToInt32(Data[1]);

            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.Boolean? iDeleteRelatedData = null;
            if (Data[2].Length != 0)
                iDeleteRelatedData = Convert.ToBoolean(Data[1]);

            System.Int32? iReference = null;
            if (Data[3].Length != 0)
                iReference = Convert.ToInt32(Data[2]);

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            //iAccountQID = (Guid)iAcc["iQID"];
            #endregion
            iCore.Gld.LG.iGld_Letters_Of_Guarantee_Cycle_Status LG_Cycle_Status = new iCore.Gld.LG.iGld_Letters_Of_Guarantee_Cycle_Status(Hallmark);

            try
            {
                LG_Cycle_Status.iGld_Letters_Of_Guarantee_Cycle_Status_Sp_Del(
                    iSession,
                    iLang,
                    ref iProcess,
                    CycleQID,
                    StatusID,
                    iUser,
                    ref iMessage,
                    ref iMessageText,
                    iDeleteRelatedData,
                    iReference
                    );
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in LG_Cycle_Status.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in LG_Cycle_Status.Columns)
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


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Letters_Of_Guarantee_Cycle_Status_Qry(string[] Credential, string[] Data)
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
            #endregion

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            #region Paramater

            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? CycleQID = null;
            if (Data[0].Length != 0)
                CycleQID = new Guid(Data[0]);

            System.Int32? StatusID = null;
            if (Data[1].Length != 0)
                StatusID = Convert.ToInt32(Data[1]);

            System.Guid? AccountantQID = null;
            if (Data[2].Length != 0)
                AccountantQID = new Guid(Data[2]);

            
            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;


            System.String Top = null;
            if (Data[6].Length != 0)
                Top = Data[6];

            System.String Where = null;
            if (Data[7].Length != 0)
                Where = Data[7];


            System.String Keyword = null;
            if (Data[8].Length != 0)
                Keyword = Data[8];


            System.String Order = null;
            if (Data[9].Length != 0)
                Order = Data[9];

            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion
            iCore.Gld.LG.iGld_Letters_Of_Guarantee_Cycle_Status LG_Status_Qry = new iCore.Gld.LG.iGld_Letters_Of_Guarantee_Cycle_Status(Hallmark);


            try
            {
                LG_Status_Qry.iGld_Letters_Of_Guarantee_Cycle_Status_Sp_Qry(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    CycleQID,
                    StatusID,
                    AccountantQID,
                    iAccountQID,
                    iUser,
                    ref iMessage,
                    ref iMessageText,
                    Top,
                    Where,
                    Keyword,
                    Order);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in LG_Status_Qry.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in LG_Status_Qry.Columns)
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

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Letters_Of_Guarantee_Cycle_Status_Qry_Count(string[] Credential, string[] Data)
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
            #endregion

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? Iprocess = null;

            System.Guid? CycleQID = null;
            if (Data[0].Length != 0)
                CycleQID = new Guid(Data[0]);

            System.Int32? StatusID = null;
            if (Data[3].Length != 0)
                StatusID = Convert.ToInt32(Data[3]);

            System.Guid? AccountantQID = null;
            if (Data[3].Length != 0)
                AccountantQID = new Guid(Data[3]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Where = null;
            if (Data[3].Length != 0)
                Where = Data[3];

            System.String Keyword = null;
            if (Data[4].Length != 0)
                Keyword = Data[4];

            System.Int32? NoOfRecords = null;

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Gld.LG.iGld_Letters_Of_Guarantee_Cycle_Status LG_Count = new iCore.Gld.LG.iGld_Letters_Of_Guarantee_Cycle_Status(Hallmark);

            try
            {
                LG_Count.iGld_Letters_Of_Guarantee_Cycle_Status_Sp_Qry_Count(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref Iprocess,
                    CycleQID,
                    StatusID,
                    AccountantQID,
                    iAccountQID,
                    iUser,
                    ref iMessage,
                    ref iMessageText,
                    Where,
                    Keyword,
                    ref NoOfRecords);

            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            JavaScriptSerializer Js = new JavaScriptSerializer();
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;

            foreach (System.Data.DataRow dr in LG_Count.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in LG_Count.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"";

            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }
    }
}
