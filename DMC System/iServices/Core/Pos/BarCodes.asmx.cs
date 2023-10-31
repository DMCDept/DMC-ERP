using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;
using DMC_System.iServices.Core.Wrm;

namespace DMC_System.iServices.Core.Pos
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

            System.String BarCode = null;
            if (Data[0].Length != 0 && Data[0] != null)
                BarCode = Data[0];


            System.Guid? ItemQID = null;
            if (Data[1].Length != 0)
                ItemQID = new Guid(Data[1]);

            System.Guid? UomQID = null;
            if (Data[2].Length != 0)
                UomQID = new Guid(Data[2]);


            System.Guid? PackageQID = null;
            if (Data[3].Length != 0)
                PackageQID = new Guid(Data[3]);

            System.Guid? BatchID = null;
            if (Data[4].Length != 0)
                BatchID = new Guid(Data[4]);

            System.Int32? BatchSID = null;
            if (Data[5].Length != 0)
                BatchSID = Convert.ToInt32(Data[5]);

            System.Guid? ExtensionQID = null;
            if (Data[6].Length != 0)
                ExtensionQID = new Guid(Data[6]);

            System.Guid? ValueQID = null;
            if (Data[7].Length != 0)
                ValueQID = new Guid(Data[7]);

            System.Int32? CopyID = null;
            if (Data[8].Length != 0)
                CopyID = Convert.ToInt32(Data[8]);

            System.Guid? iAccountQID = null;
            if (Data[9].Length != 0)
                iAccountQID = new Guid(Data[9]);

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

            iCore.Pos.POS_BarCodes BarCodes = new iCore.Pos.POS_BarCodes(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = BarCodes.GetOrigin(
                    BarCode,
                    ItemQID,
                    UomQID,
                    PackageQID,
                    BatchID,
                    BatchSID,
                    ExtensionQID,
                    ValueQID,
                    CopyID,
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
            System.String BarCode = null;
            if (Data[0].Length != 0 && Data[0] != null)
                BarCode = Data[0];


            System.Guid? ItemQID = null;
            if (Data[1].Length != 0)
                ItemQID = new Guid(Data[1]);

            System.Guid? UomQID = null;
            if (Data[2].Length != 0)
                UomQID = new Guid(Data[2]);


            System.Guid? PackageQID = null;
            if (Data[3].Length != 0)
                PackageQID = new Guid(Data[3]);

            System.Guid? BatchID = null;
            if (Data[4].Length != 0)
                BatchID = new Guid(Data[4]);

            System.Int32? BatchSID = null;
            if (Data[5].Length != 0)
                BatchSID = Convert.ToInt32(Data[5]);

            System.Guid? ExtensionQID = null;
            if (Data[6].Length != 0)
                ExtensionQID = new Guid(Data[6]);

            System.Guid? ValueQID = null;
            if (Data[7].Length != 0)
                ValueQID = new Guid(Data[7]);

            System.Int32? CopyID = null;
            if (Data[8].Length != 0)
                CopyID = Convert.ToInt32(Data[8]);

            System.Guid? iAccountQID = null;
            if (Data[9].Length != 0)
                iAccountQID = new Guid(Data[9]);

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

            iCore.Pos.POS_BarCodes BarCodes = new iCore.Pos.POS_BarCodes(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = BarCodes.GetView(
                    BarCode,
                    ItemQID,
                    UomQID,
                    PackageQID,
                    BatchID,
                    BatchSID,
                    ExtensionQID,
                    ValueQID,
                    CopyID,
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
        public string POS_BarCodes_Sp_Qry(string[] Credential, string[] Data)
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
            if (Data[0].Length != 0 && Data[0] != null)
                BarCode = Data[0];


            System.Guid? ItemQID = null;
            if (Data[1].Length != 0)
                ItemQID = new Guid(Data[1]);

            System.Guid? UomQID = null;
            if (Data[2].Length != 0)
                UomQID = new Guid(Data[2]);


            System.Guid? PackageQID = null;
            if (Data[3].Length != 0)
                PackageQID = new Guid(Data[3]);

            System.Guid? BatchID = null;
            if (Data[4].Length != 0)
                BatchID = new Guid(Data[4]);

            System.Int32? BatchSID = null;
            if (Data[5].Length != 0)
                BatchSID = Convert.ToInt32(Data[5]);

            System.Guid? ExtensionQID = null;
            if (Data[6].Length != 0)
                ExtensionQID = new Guid(Data[6]);

            System.Guid? ValueQID = null;
            if (Data[7].Length != 0)
                ValueQID = new Guid(Data[7]);

            System.Int32? CopyID = null;
            if (Data[8].Length != 0)
                CopyID = Convert.ToInt32(Data[8]);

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

            iCore.Pos.POS_BarCodes BarCodes = new iCore.Pos.POS_BarCodes(Hallmark);


            #region BarCodes
            try
            {
                #region POS_BarCodes_Sp_Qry  
                BarCodes.POS_BarCodes_Sp_Qry(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                   BarCode,
                                                    ItemQID,
                                                    UomQID,
                                                    PackageQID,
                                                    BatchID,
                                                    BatchSID,
                                                    ExtensionQID,
                                                    ValueQID,
                                                    CopyID,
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


            foreach (System.Data.DataRow dr in BarCodes.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in BarCodes.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            #endregion

            #region TotalRecordsNo
            int TotalRecordsNo = BarCodes.POS_BarCodes_Fn_Count(null);
            int? RecordsNo = iAffectedRowsNo;
            var iAccountName = iAcc["Name"];
            #endregion

            #region RecordsNo
            int? ResultOfRecords = 0;
            BarCodes.POS_BarCodes_Sp_Qry
            (ref iAffectedRowsNo,
            iSession,
            iLang,
            ref iProcess,
            BarCode,
            ItemQID,
            UomQID,
            PackageQID,
            BatchID,
            BatchSID,
            ExtensionQID,
            ValueQID,
            CopyID,
            iAccountQID,
            iUser,
            ref iMessage,
            ref iMessageText,
            Top,
            Where,
            Keyword,
            Order);
            #endregion


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"";
            result += ",\"TotalRecordsNo\":";
            result += TotalRecordsNo.ToString();
            result += ",\"RecordsNo\":";
            result += RecordsNo.ToString();
            result += ",\"ResultOfRecords\":";
            result += ResultOfRecords.ToString();
            result += ",\n\"iAccountName\":\"";
            result += iAccountName.ToString() + "\"";
            result += ",\n\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }


        bool AcceptLocalizations(string name)
        {
            bool result = false;
            switch (name)
            {
                //case "iQID": result = true; break;
                //case "LanguageCultureQID": result = true; break;
                //case "ObjectID": result = false; break;
                //case "Key1St": result = true; break;
                //case "Key2Nd": result = true; break;
                //case "Key3Rd": result = true; break;
                //case "Key4Th": result = true; break;
                //case "KeyOther": result = true; break;
                case "ColumnName": result = true; break;
                case "DataText": result = true; break;
                //case "LanguageCultureQID_Name": result = true; break;
                case "LanguageCultureQID_iUID": result = true; break;
                //case "iAccountQID_Name": result = true; break;
                default: result = false; break;
            }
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
                case "ItemQID": result = true; break;
                case "UomQID": result = true; break;
                case "PackageQID": result = true; break;
                case "BatchID": result = true; break;
                case "BatchSID": result = true; break;
                case "ExtensionQID": result = true; break;
                case "ValueQID": result = true; break;
                case "CopyID": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "iLangBarCode": result = true; break;
                case "iLangLinear": result = true; break;
                case "iLangImageURL": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                case "BatchSID_Description": result = true; break;
                case "iLangBatchSID_Description": result = true; break;
                case "BatchID_Description": result = true; break;
                case "iLangBatchID_Description": result = true; break;
                case "ValueQID_Name": result = true; break;
                case "iLangValueQID_Name": result = true; break;
                case "ExtensionQID_Name": result = true; break;
                case "iLangExtensionQID_Name": result = true; break;
                case "CopyID_OriginNumber": result = true; break;
                case "iLangCopyID_OriginNumber": result = true; break;
                case "ValueQID_iEntryTime": result = true; break;
                case "iLangValueQID_iEntryTime": result = true; break;
                case "PackageQID_Name": result = true; break;
                case "iLangPackageQID_Name": result = true; break;
                case "ItemQID_Name": result = true; break;
                case "iLangItemQID_Name": result = true; break;
                case "UomQID_Name": result = true; break;
                case "iLangUomQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        string Get_POS_BarCodes_Qry(System.String BarCode)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            System.Guid? ItemQID= null;
            System.Guid? UomQID = null;
            System.Guid? PackageQID = null;
            System.Guid? BatchID = null;
            System.Int32? BatchSID = null;
            System.Guid? ExtensionQID = null;
            System.Guid? ValueQID = null;
            System.Int32? CopyID = null;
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

            iCore.Pos.POS_BarCodes BarCodes = new iCore.Pos.POS_BarCodes(Hallmark);


            try
            {
                BarCodes.POS_BarCodes_Sp_Qry(
                                    ref iAffectedRowsNo,
                                    iSession,
                                    iLang,
                                    ref iProcess,
                                    BarCode,
                                    ItemQID,
                                    UomQID,
                                    PackageQID,
                                    BatchID,
                                    BatchSID,
                                    ExtensionQID,
                                    ValueQID,
                                    CopyID,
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
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in BarCodes.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in BarCodes.Columns)
                {
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            result += Js.Serialize(rows);
            return result;
        }
    }
}
