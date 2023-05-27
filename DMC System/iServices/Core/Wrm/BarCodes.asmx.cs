using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;

namespace DMC_System.iServices.Core.Wrm
{
    /// <summary>
    /// Summary description for BarCodes
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class BarCodes : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public BarCodes()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_BarCodes_Sp_Qry(string[] Credential, string[] Data)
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

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.String BarCode = null;
            if (Data[0].Length != 0)
                BarCode = Data[0];

            System.Guid? ProductQID = null;
            if (Data[1].Length != 0)
                ProductQID = new Guid(Data[1]);

            System.Guid? UomQID = null;
            if (Data[2].Length != 0)
                UomQID = new Guid(Data[2]);

            System.Guid? PackageQID = null;
            if (Data[3].Length != 0)
                PackageQID = new Guid(Data[3]);

            System.Guid? ExtensionQID = null;
            if (Data[4].Length != 0)
                ExtensionQID = new Guid(Data[4]);

            System.Guid? ValueQID = null;
            if (Data[5].Length != 0)
                ValueQID = new Guid(Data[5]);

            System.Int32? CopyID = null;
            if (Data[6].Length != 0)
                CopyID = Convert.ToInt32(Data[6]);

            System.Guid? BatchQID = null;
            if (Data[7].Length != 0)
                BatchQID = new Guid(Data[7]);

            System.Int32? BatchSID = null;
            if (Data[8].Length != 0)
                BatchSID = Convert.ToInt32(Data[8]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[9].Length != 0)
                Top = Data[9];

            System.String Where = null;
            if (Data[10].Length != 0)
                Where = Data[10];


            System.String Keyword = null;
            if (Data[11].Length != 0)
                Keyword = Data[11];


            System.String Order = null;
            if (Data[12].Length != 0)
                Order = Data[12];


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
            #endregion

            iCore.Wrm.iWrm_BarCodes barCodes = new iCore.Wrm.iWrm_BarCodes(Hallmark);

            #region BarCodes
            try
            {
                #region iWrm_BarCodes_Sp_Qry  
                barCodes.iWrm_BarCodes_Sp_Qry(
                                             ref iAffectedRowsNo,
                                             iSession,
                                             iLang,
                                             ref iProcess,
                                             BarCode,
                                             ProductQID,
                                             UomQID,
                                             PackageQID,
                                             ExtensionQID,
                                             ValueQID,
                                             CopyID,
                                             BatchQID,
                                             BatchSID,
                                             iAccountQID,
                                             iUser,
                                             ref iMessage,
                                             ref iMessageText,
                                             Top,
                                             Where,
                                             Keyword,
                                             Order);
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


            foreach (System.Data.DataRow dr in barCodes.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in barCodes.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";
                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);

                    if (dc.ColumnName == "ExpiredDate")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateValue(data);
                    }
                    else if (dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Balance") || dc.ColumnName.Contains("Quantity") || dc.ColumnName.Contains("OnHand"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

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
        public string iWrm_BarCodes_Sp_Ins(string[] Credential, string[] Data)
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

            #region Paramater
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;


            System.String BarCode = null;
            if (Data[0].Length != 0)
                BarCode = Data[0];

            System.String Linear = null;
            if (Data[1].Length != 0)
                Linear = Data[1];

            System.String ImageURL = null;
            if (Data[2].Length != 0)
                ImageURL = Data[2];

            System.Guid? ProductQID = null;
            if (Data[3].Length != 0)
                ProductQID = new Guid(Data[3]);

            System.Guid? UomQID = null;
            if (Data[4].Length != 0)
                UomQID = new Guid(Data[4]);

            System.Guid? PackageQID = null;
            if (Data[5].Length != 0)
                PackageQID = new Guid(Data[5]);

            System.Guid? ExtensionQID = null;
            if (Data[6].Length != 0)
                ExtensionQID = new Guid(Data[6]);

            System.Guid? ValueQID = null;
            if (Data[7].Length != 0)
                ValueQID = new Guid(Data[7]);

            System.Int32? CopyID = null;
            if (Data[8].Length != 0)
                CopyID = Convert.ToInt32(Data[8]);

            System.Guid? BatchQID = null;
            if (Data[9].Length != 0)
                BatchQID = new Guid(Data[9]);


            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iWrm-BarCodes";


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

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;



            #endregion

            iCore.Wrm.iWrm_BarCodes barCodes = new iCore.Wrm.iWrm_BarCodes(Hallmark);


            try
            {
                #region iWrm_BarCodes_Sp_Ins
                barCodes.iWrm_BarCodes_Sp_Ins(
                   iSession,
                   iLang,
                   ref iProcess,
                   BarCode,
                   Linear,
                   ImageURL,
                   ProductQID,
                   UomQID,
                   PackageQID,
                   ExtensionQID,
                   ValueQID,
                   CopyID,
                   BatchQID,
                   iAccountQID,
                   iEntry,
                   iEntryTime,
                   iEntrySystem,
                   iEntryDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                //iMessageText = "Number of effected rows is " + barCodes.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            string msg = "";

            if (!string.IsNullOrEmpty(iMessageText))
            {
                msg = iMessageText.Replace("\r", " ").Replace("\n", " ");
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + msg + "\",\n";
            result += "\"iData\":";
            result += GetBarCode(BarCode, ProductQID, PackageQID, BatchQID);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_BarCodes_Sp_Verify(string[] Credential, string[] Data)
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

            #region Paramater
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;


            System.String BarCode = null;
            if (Data[0].Length != 0)
                BarCode = Data[0];

            System.Guid? ProductQID = null;
            if (Data[1].Length != 0)
                ProductQID = new Guid(Data[1]);

            System.Guid? UomQID = null;
            if (Data[2].Length != 0)
                UomQID = new Guid(Data[2]);

            System.Guid? PackageQID = null;
            if (Data[3].Length != 0)
                PackageQID = new Guid(Data[3]);

            System.Guid? ExtensionQID = null;
            if (Data[4].Length != 0)
                ExtensionQID = new Guid(Data[4]);

            System.Guid? ValueQID = null;
            if (Data[5].Length != 0)
                ValueQID = new Guid(Data[5]);

            System.Int32? CopyID = null;
            if (Data[6].Length != 0)
                CopyID = Convert.ToInt32(Data[6]);

            System.Guid? BatchQID = null;
            if (Data[7].Length != 0)
                BatchQID = new Guid(Data[7]);

            System.Int32? BatchSID = null;
            if (Data[8].Length != 0)
                BatchSID = Convert.ToInt32(Data[8]);


            System.Guid? iAccountQID = null;

            //System.String iEntry = HttpContext.Current.User.Identity.Name;

            //System.DateTime? iEntryTime = DateTime.Now;

            //System.String iEntrySystem = "DMS-iWrm-Codes";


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

            //System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;



            #endregion

            iCore.Wrm.iWrm_BarCodes barCodes = new iCore.Wrm.iWrm_BarCodes(Hallmark);


            try
            {
                #region iWrm_BarCodes_Sp_Verify
                barCodes.iWrm_BarCodes_Sp_Verify(
                   iSession,
                   iLang,
                   ref iProcess,
                   BarCode,
                   ProductQID,
                   UomQID,
                   PackageQID,
                   ExtensionQID,
                   ValueQID,
                   CopyID,
                   BatchQID,
                   BatchSID,
                   iAccountQID,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            string msg = "";

            if (!string.IsNullOrEmpty(iMessageText))
            {
                msg = iMessageText.Replace("\r", " ").Replace("\n", " ");
            }

            if (iMessage != 5)
            {
               

                result = "{\"iClass\":\"Success\", \"iMessage\":\"" + msg + "\",\n";
                result += "\"iData\":";
                result += GetBarCode(BarCode, ProductQID, PackageQID, BatchQID);
                result += "\n}";

            }
            else
            {
                result = "{\"iClass\":\"Success\", \"iMessage\":\"" + msg + "\"}";
            }

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_BarCodes_Sp_Del(string[] Credential, string[] Data)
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

            #region Paramater
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;


            System.String BarCode = null;
            if (Data[0].Length != 0)
                BarCode = Data[0];

            System.Guid? iAccountQID = null;

            System.Boolean? iDeleteRelatedData = null;
            System.Int32? iReference = null;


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

            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;



            #endregion

            iCore.Wrm.iWrm_BarCodes barCodes = new iCore.Wrm.iWrm_BarCodes(Hallmark);


            try
            {
                #region iWrm_BarCodes_Sp_Del
                barCodes.iWrm_BarCodes_Sp_Del(
                   iSession,
                   iLang,
                   ref iProcess,
                   BarCode,
                   iUser,
                   ref iMessage,
                   ref iMessageText,
                   iDeleteRelatedData,
                   iReference);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"}";

            return result;
        }

        string GetBarCode(System.String BarCode, System.Guid? ProductQID, System.Guid? PackageQID, System.Guid? BatchQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = null;
            System.Int32? iProcess = null;
            //System.Guid? ProductQID = null;
            System.Guid? UomQID = null;
            //System.Guid? PackageQID = null;
            System.Guid? ExtensionQID = null;
            System.Guid? ValueQID = null;
            System.Int32? CopyID = null;
            //System.Guid? BatchQID = null;
            System.Int32? BatchSID = null;
            System.Guid? iAccountQID = null;
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Top = "Top 1";
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;
            System.Data.DataRow iAcc;
            iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Wrm.iWrm_BarCodes barCodes = new iCore.Wrm.iWrm_BarCodes(Hallmark);
            #region GetBarCode
            barCodes.iWrm_BarCodes_Sp_Qry(
                                           ref iAffectedRowsNo,
                                           iSession,
                                           iLang,
                                           ref iProcess,
                                           BarCode,
                                           ProductQID,
                                           UomQID,
                                           PackageQID,
                                           ExtensionQID,
                                           ValueQID,
                                           CopyID,
                                           BatchQID,
                                           BatchSID,
                                           iAccountQID,
                                           iUser,
                                           ref iMessage,
                                           ref iMessageText,
                                           Top,
                                           Where,
                                           Keyword,
                                           Order);
            #endregion

            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in barCodes.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in barCodes.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";
                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);
                    else if (dc.ColumnName.Contains("Date"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateValue(data);
                    }
                    else if (dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Balance") || dc.ColumnName.Contains("Quantity") || dc.ColumnName.Contains("OnHand"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

                rows.Add(row);
            }

            result += Js.Serialize(rows);
            return result;
        }

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "BarCode": result = true; break;
                case "Linear": result = true; break;
                case "ImageURL": result = true; break;
                case "ProductQID": result = true; break;
                case "UomQID": result = true; break;
                case "PackageQID": result = true; break;
                case "ExtensionQID": result = true; break;
                case "ValueQID": result = true; break;
                case "CopyID": result = true; break;
                case "BatchQID": result = true; break;
                case "BatchSID": result = true; break;
                case "iAccountQID": result = true; break;
                //case "iEntry": result = true; break;
                //case "iEntryTime": result = true; break;
                //case "iEntrySystem": result = true; break;
                //case "iEntryDevice": result = true; break;
                //case "iModify": result = true; break;
                //case "iModifyTime": result = true; break;
                //case "iModifySystem": result = true; break;
                //case "iModifyDevice": result = true; break;
                case "UomQID_Name": result = true; break;
                case "iLangUomQID_Name": result = true; break;
                case "ProductQID_Name": result = true; break;
                case "iLangProductQID_Name": result = true; break;
                case "ValueQID_Name": result = true; break;
                case "iLangValueQID_Name": result = true; break;
                case "ExtensionQID_Name": result = true; break;
                case "iLangExtensionQID_Name": result = true; break;
                //case "ValueQID_iEntryTime": result = true; break;
                //case "iLangValueQID_iEntryTime": result = true; break;
                //case "PackageQID_iEntryTime": result = true; break;
                //case "iLangPackageQID_iEntryTime": result = true; break;
                //case "UomQID_iEntryTime": result = true; break;
                //case "iLangUomQID_iEntryTime": result = true; break;
                case "PackageQID_Name": result = true; break;
                case "iLangPackageQID_Name": result = true; break;
                case "BarHasBatch": result = true; break;
                case "ExpiredDate": result = true; break;
                case "Lot": result = true; break;
                case "ProductQID_iUID": result = true; break;
                case "PackageQID_Quantity": result = true; break;
                default: result = false; break;
            }
            return result;
        }
    }
}
