using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;

namespace DMC_System.iServices.Core.Arc
{
    /// <summary>
    /// Summary description for Files
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
   [System.Web.Script.Services.ScriptService]
    public class Files : System.Web.Services.WebService
    {

        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Files()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iArc_Files_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? FolderQID = null;
            if (Data[1].Length != 0)
                FolderQID = new Guid(Data[1]);

            System.Guid? ClassQID = null;
            if (Data[2].Length != 0)
                ClassQID = new Guid(Data[2]);

            System.Guid? CategoryQID = null;
            if (Data[3].Length != 0)
                CategoryQID = new Guid(Data[3]);

            System.Guid? TypeQID = null;
            if (Data[4].Length != 0)
                TypeQID = new Guid(Data[4]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[5].Length != 0)
                Top = Data[5];

            System.String Where = null;
            if (Data[6].Length != 0)
                Where = Data[6];


            System.String Keyword = null;
            if (Data[7].Length != 0)
                Keyword = Data[7];


            System.String Order = null;
            if (Data[8].Length != 0)
                Order = Data[8];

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

            iCore.Arc.iArc_Files files = new iCore.Arc.iArc_Files(Hallmark);


            #region files
            try
            {
                #region iArc_Files_Sp_Qry  
                files.iArc_Files_Sp_Qry(

             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             iQID,
             FolderQID,
             ClassQID,
             CategoryQID,
             TypeQID,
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


            foreach (System.Data.DataRow dr in files.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in files.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    //row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());

                    object data = dr[dc.ColumnName];
                    string datastring = "";
                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);

                    if (dc.ColumnName == "DateTime")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

                rows.Add(row);
            }
            #endregion


            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iArc_Files_Fn_Count  
                TotalRecordsNo = files.iArc_Files_Fn_Count(null);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            #region RecordsNo
            int RecordsNo = iAffectedRowsNo;
            #endregion

            #region ResultOfRecords
            int? ResultOfRecords = 0;
            try
            {
                #region iArc_Files_Sp_Qry_Count  
                files.iArc_Files_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     iQID,
                                     FolderQID,
                                     ClassQID,
                                     CategoryQID,
                                     TypeQID,
                                     iUser,
                                     ref iMessage,
                                     ref iMessageText,
                                     Where,
                                     Keyword,
                                     ref ResultOfRecords);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            List<System.Xml.XmlNode> langs = languages.GetLanguages();

            #region langs

            List<Dictionary<string, string>> langsrows = new List<Dictionary<string, string>>();

            Dictionary<string, string> langrow;

            foreach (System.Xml.XmlNode l in langs)
            {
                langrow = new Dictionary<string, string>();
                langrow.Add("NodeName", l.Name);
                langrow.Add("Name", l.Attributes["Name"].Value);
                langrow.Add("NaturalName", l.Attributes["NaturalName"].Value);
                langrow.Add("Class", l.Attributes["Class"].Value);
                langrow.Add("Icon", l.Attributes["Icon"].Value);
                langrow.Add("NativeName", l.Attributes["NativeName"].Value);
                langsrows.Add(langrow);
            }
            #endregion

            List<Dictionary<string, string>> Localizerows = new List<Dictionary<string, string>>();
            Dictionary<string, string> Localizerow;
            if (iQID != null)
            {
                iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

                TableLocalizations.iSys_TableLocalizations_Sp_Query(iSession, null, ref iProcess, null, "[iArc].[Files]", iQID, null, null, null, null,
                                                                              null, iAccountQID, null, ref iMessage, ref iMessageText, null, null, null, null, null);

                foreach (System.Data.DataRow dr in TableLocalizations.Rows)
                {
                    Localizerow = new Dictionary<string, string>();

                    foreach (System.Data.DataColumn dc in TableLocalizations.Columns)
                    {
                        if (AcceptLocalizations(dc.ColumnName))
                            Localizerow.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                    }

                    Localizerows.Add(Localizerow);
                }
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);

            if (iQID == null)
            {
                result += ",\"iDataLang\":";
                result += Js.Serialize(langsrows);
                result += ",\"TotalRecordsNo\":";
                result += TotalRecordsNo.ToString();
                result += ",\"RecordsNo\":";
                result += RecordsNo.ToString();
                result += ",\"ResultOfRecords\":";
                result += ResultOfRecords.ToString();
            }
            else
            {
                result += ",\"iDataLocalize\":";
                result += Js.Serialize(Localizerows);
            }

            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iArc_Files_Sp_Ins(string[] Credential, string[] Data)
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


            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.String iUID = null;
            if (Data[1] != null && Data[1].Length != 0)
                iUID = Data[1];

            System.DateTime? UploadDateTime = DateTime.Now;

            System.DateTime? CreationTime = null;
            if (Data[2] != null && Data[2].Length != 0)
                CreationTime = Convert.ToDateTime(Data[2]);

            System.String Directory = null;
            if (Data[3] != null && Data[3].Length != 0)
                Directory = Data[3];

            System.Boolean? Exists = null;
            if (Data[4] != null && Data[4].Length != 0)
                Exists = Convert.ToBoolean(Data[4]);

            System.String Extension = null;
            if (Data[5] != null && Data[5].Length != 0)
                Extension = Data[5];

            System.String FullName = null;
            if (Data[6] != null && Data[6].Length != 0)
                FullName = Data[6];

            System.Boolean? IsReadOnly = null;
            if (Data[7] != null && Data[7].Length != 0)
                IsReadOnly = Convert.ToBoolean(Data[7]);

            System.DateTime? LastAccessTime = null;
            if (Data[8] != null && Data[8].Length != 0)
                LastAccessTime = Convert.ToDateTime(Data[8]);

            System.DateTime? LastWriteTime = null;
            if (Data[9] != null && Data[9].Length != 0)
                LastWriteTime = Convert.ToDateTime(Data[9]);

            System.Int32? Length = null;
            if (Data[10] != null && Data[10].Length != 0)
                Length = Convert.ToInt32(Data[10]);

            System.String PhysicalPath = null;
            if (Data[11] != null && Data[11].Length != 0)
                PhysicalPath = Data[11];

            System.String VirtualPath = null;
            if (Data[12] != null && Data[12].Length != 0)
                VirtualPath = Data[12];

            System.Int32? Height = null;
            if (Data[13] != null && Data[13].Length != 0)
                Height = Convert.ToInt32(Data[13]);

            System.Int32? Width = null;
            if (Data[14] != null && Data[14].Length != 0)
                Width = Convert.ToInt32(Data[14]);

            System.String ReferenceModule = null;
            if (Data[15] != null && Data[15].Length != 0)
                ReferenceModule = Data[15];

            System.String ReferenceID = null;
            if (Data[16] != null && Data[16].Length != 0)
                ReferenceID = Data[16];

            System.DateTime? ReferenceDate = null;
            if (Data[17] != null && Data[17].Length != 0)
                ReferenceDate = Convert.ToDateTime(Data[17]);
            else ReferenceDate = DateTime.Now;

            System.Guid? SourceQID1 = null;
            if (Data[18] != null && Data[18].Length != 0)
                SourceQID1 = new Guid(Data[18]);

            System.Guid? SourceQID2 = null;
            if (Data[19] != null && Data[19].Length != 0)
                SourceQID2 = new Guid(Data[19]);

            System.Guid? SourceQID3 = null;
            if (Data[20] != null && Data[20].Length != 0)
                SourceQID3 = new Guid(Data[20]);

            System.Int32? SourceSID = null;
            if (Data[21] != null && Data[21].Length != 0)
                SourceSID  = Convert.ToInt32(Data[21]);

            System.String SourceID = null;
            if (Data[22] != null && Data[22].Length != 0)
                SourceID = Data[22];

            System.Guid? FolderQID = null;
            if (Data[23] != null && Data[23].Length != 0)
                FolderQID = new Guid(Data[23]);

            System.Guid? ClassQID = null;
            if (Data[24] != null && Data[24].Length != 0)
                ClassQID = new Guid(Data[24]);

            System.Guid? CategoryQID = null;
            if (Data[25] != null && Data[25].Length != 0)
                CategoryQID = new Guid(Data[25]);

            System.Guid? TypeQID = null;
            if (Data[26] != null && Data[26].Length != 0)
                TypeQID = new Guid(Data[26]);

            System.String Description = null;
            if (Data[27] != null && Data[27].Length != 0)
                Description = Data[27];

            System.String SystemDescription = null;
            if (Data[28] != null && Data[28].Length != 0)
                SystemDescription = Data[28];

            System.Boolean? IsDeleted = null;
            if (Data[29] != null && Data[29].Length != 0)
                IsDeleted = Convert.ToBoolean(Data[29]);

            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iArc-Files";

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

            iCore.Arc.iArc_Files files = new iCore.Arc.iArc_Files(Hallmark);


            try
            {
                #region iArc_Files_Sp_Ins

                files.iArc_Files_Sp_Ins(
                   iSession,
                   iLang,
                   ref iProcess,
                   ref iQID,
                   iUID,
                   UploadDateTime,
                   CreationTime,
                   Directory,
                   Exists,
                   Extension,
                   FullName,
                   IsReadOnly,
                   LastAccessTime,
                   LastWriteTime,
                   Length,
                   PhysicalPath,
                   VirtualPath,
                   Height,
                   Width,
                   ReferenceModule,
                   ReferenceID,
                   ReferenceDate,
                   SourceQID1,
                   SourceQID2,
                   SourceQID3,
                   SourceSID,
                   SourceID,
                   FolderQID,
                   ClassQID,
                   CategoryQID,
                   TypeQID,
                   Description,
                   SystemDescription,
                   IsDeleted,
                   iAccountQID,
                   iEntry,
                   iEntryTime,
                   iEntrySystem,
                   iEntryDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + files.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetFolders(iQID, FolderQID);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iArc_Files_Sp_Upd(string[] Credential, string[] Data)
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

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? iQIDOld = null;
            if (Data[1].Length != 0)
                iQIDOld = new Guid(Data[1]);

            System.String iUID = null;
            if (Data[2] != null && Data[2].Length != 0)
                iUID = Data[2];

            System.DateTime? UploadDateTime = DateTime.Now;

            System.DateTime? CreationTime = null;
            if (Data[3] != null && Data[3].Length != 0)
                CreationTime = Convert.ToDateTime(Data[3]);

            System.String Directory = null;
            if (Data[4] != null && Data[4].Length != 0)
                Directory = Data[4];

            System.Boolean? Exists = null;
            if (Data[5] != null && Data[5].Length != 0)
                Exists = Convert.ToBoolean(Data[5]);

            System.String Extension = null;
            if (Data[6] != null && Data[6].Length != 0)
                Extension = Data[6];

            System.String FullName = null;
            if (Data[7] != null && Data[7].Length != 0)
                FullName = Data[7];

            System.Boolean? IsReadOnly = null;
            if (Data[8] != null && Data[8].Length != 0)
                IsReadOnly = Convert.ToBoolean(Data[8]);

            System.DateTime? LastAccessTime = null;
            if (Data[9] != null && Data[9].Length != 0)
                LastAccessTime = Convert.ToDateTime(Data[9]);

            System.DateTime? LastWriteTime = null;
            if (Data[10] != null && Data[10].Length != 0)
                LastWriteTime = Convert.ToDateTime(Data[10]);

            System.Int32? Length = null;
            if (Data[11] != null && Data[11].Length != 0)
                Length = Convert.ToInt32(Data[11]);

            System.String PhysicalPath = null;
            if (Data[12] != null && Data[12].Length != 0)
                PhysicalPath = Data[12];

            System.String VirtualPath = null;
            if (Data[13] != null && Data[13].Length != 0)
                VirtualPath = Data[13];

            System.Int32? Height = null;
            if (Data[14] != null && Data[14].Length != 0)
                Height = Convert.ToInt32(Data[14]);

            System.Int32? Width = null;
            if (Data[15] != null && Data[15].Length != 0)
                Width = Convert.ToInt32(Data[15]);

            System.String ReferenceModule = null;
            if (Data[16] != null && Data[16].Length != 0)
                ReferenceModule = Data[16];

            System.String ReferenceID = null;
            if (Data[17] != null && Data[17].Length != 0)
                ReferenceID = Data[17];

            System.DateTime? ReferenceDate = null;
            if (Data[18] != null && Data[18].Length != 0)
                ReferenceDate = Convert.ToDateTime(Data[18]);
            else ReferenceDate = DateTime.Now;

            System.Guid? SourceQID1 = null;
            if (Data[19] != null && Data[19].Length != 0)
                SourceQID1 = new Guid(Data[19]);

            System.Guid? SourceQID2 = null;
            if (Data[20] != null && Data[20].Length != 0)
                SourceQID2 = new Guid(Data[20]);

            System.Guid? SourceQID3 = null;
            if (Data[21] != null && Data[21].Length != 0)
                SourceQID3 = new Guid(Data[21]);

            System.Int32? SourceSID = null;
            if (Data[22] != null && Data[22].Length != 0)
                SourceSID = Convert.ToInt32(Data[22]);

            System.String SourceID = null;
            if (Data[23] != null && Data[23].Length != 0)
                SourceID = Data[23];

            System.Guid? FolderQID = null;
            if (Data[24] != null && Data[24].Length != 0)
                FolderQID = new Guid(Data[24]);

            System.Guid? ClassQID = null;
            if (Data[25] != null && Data[25].Length != 0)
                ClassQID = new Guid(Data[25]);

            System.Guid? CategoryQID = null;
            if (Data[26] != null && Data[26].Length != 0)
                CategoryQID = new Guid(Data[26]);

            System.Guid? TypeQID = null;
            if (Data[27] != null && Data[27].Length != 0)
                TypeQID = new Guid(Data[27]);

            System.String Description = null;
            if (Data[28] != null && Data[28].Length != 0)
                Description = Data[28];

            System.String SystemDescription = null;
            if (Data[29] != null && Data[29].Length != 0)
                SystemDescription = Data[29];

            System.Boolean? IsDeleted = null;
            if (Data[30] != null && Data[30].Length != 0)
                IsDeleted = Convert.ToBoolean(Data[30]);

            System.Guid? iAccountQID = null;

            System.String iModify = UserName;

            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = "DMS-iArc-Files";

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

            System.String iModifyDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];


            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;



            #endregion

            iCore.Arc.iArc_Files files = new iCore.Arc.iArc_Files(Hallmark);


            try
            {
                #region iArc_Files_Sp_Upd
                files.iArc_Files_Sp_Upd(
                   iSession,
                   iLang,
                   ref iProcess,
                   iQID,
                   iQIDOld,
                   iUID,
                   UploadDateTime,
                   CreationTime,
                   Directory,
                   Exists,
                   Extension,
                   FullName,
                   IsReadOnly,
                   LastAccessTime,
                   LastWriteTime,
                   Length,
                   PhysicalPath,
                   VirtualPath,
                   Height,
                   Width,
                   ReferenceModule,
                   ReferenceID,
                   ReferenceDate,
                   SourceQID1,
                   SourceQID2,
                   SourceQID3,
                   SourceSID,
                   SourceID,
                   FolderQID,
                   ClassQID,
                   CategoryQID,
                   TypeQID,
                   Description,
                   SystemDescription,
                   IsDeleted,
                   iAccountQID,
                   iModify,
                   iModifyTime,
                   iModifySystem,
                   iModifyDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + files.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in files.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in files.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetFolders(iQID, FolderQID);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iArc_Files_Sp_Del(string[] Credential, string[] Data)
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


            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.Boolean? iDeleteRelatedData = null;
            if (Data[1].Length != 0)
                iDeleteRelatedData = Convert.ToBoolean(Data[1]);

            System.Int32? iReference = null;
            if (Data[2].Length != 0)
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

            iCore.Arc.iArc_Files files = new iCore.Arc.iArc_Files(Hallmark);


            try
            {
                files.iArc_Files_Sp_Del(
                                 iSession,
                                 iLang,
                                 ref iProcess,
                                 iQID,
                                 iUser,
                                 ref iMessage,
                                 ref iMessageText,
                                 iDeleteRelatedData,
                                 iReference);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

            TableLocalizations.iSys_TableLocalizations_Sp_Delete(iSession, null, ref iProcess, null, "[iArc].[Files]", iQID, null, null, null, null,
                                                                              null, ref iMessage, ref iMessageText);




            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"}";

            return result;

        }

        string GetFolders(System.Guid? iQID, System.Guid? FolderQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = null;
            System.Int32? iProcess = null;
            System.Guid? ClassQID = null;
            System.Guid? CategoryQID = null;
            System.Guid? TypeQID = null;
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

            iCore.Arc.iArc_Files files = new iCore.Arc.iArc_Files(Hallmark);
            #region GetFolders
            files.iArc_Files_Sp_Qry(
                            ref iAffectedRowsNo,
                         iSession,
                         iLang,
                         ref iProcess,
                         iQID,
                         FolderQID,
                         ClassQID,
                         CategoryQID,
                         TypeQID,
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

            foreach (System.Data.DataRow dr in files.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in files.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";
                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);

                    if (dc.ColumnName == "DateTime" || dc.ColumnName.Contains("BirthDate"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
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
                case "iQID": result = true; break;
                case "iUID": result = true; break;
                case "UploadDateTime": result = true; break;
                case "CreationTime": result = true; break;
                case "Directory": result = true; break;
                case "Exists": result = true; break;
                case "Extension": result = true; break;
                case "FullName": result = true; break;
                case "IsReadOnly": result = true; break;
                case "LastAccessTime": result = true; break;
                case "LastWriteTime": result = true; break;
                case "Length": result = true; break;
                case "PhysicalPath": result = true; break;
                case "VirtualPath": result = true; break;
                case "Height": result = true; break;
                case "Width": result = true; break;
                case "ReferenceModule": result = true; break;
                case "ReferenceID": result = true; break;
                case "ReferenceDate": result = true; break;
                case "SourceQID1": result = true; break;
                case "SourceQID2": result = true; break;
                case "SourceQID3": result = true; break;
                case "SourceSID": result = true; break;
                case "SourceID": result = true; break;
                case "FolderQID": result = true; break;
                case "ClassQID": result = true; break;
                case "CategoryQID": result = true; break;
                case "TypeQID": result = true; break;
                case "Description": result = true; break;
                case "SystemDescription": result = true; break;
                case "IsDeleted": result = true; break;
                case "iAccountQID": result = true; break;
                //case "iEntry": result = true; break;
                //case "iEntryTime": result = true; break;
                //case "iEntrySystem": result = true; break;
                //case "iEntryDevice": result = true; break;
                //case "iModify": result = true; break;
                //case "iModifyTime": result = true; break;
                //case "iModifySystem": result = true; break;
                //case "iModifyDevice": result = true; break;
                case "iLangiUID": result = true; break;
                case "iLangDirectory": result = true; break;
                case "iLangExtension": result = true; break;
                case "iLangFullName": result = true; break;
                case "iLangPhysicalPath": result = true; break;
                case "iLangVirtualPath": result = true; break;
                case "iLangReferenceModule": result = true; break;
                case "iLangReferenceID": result = true; break;
                case "iLangSourceID": result = true; break;
                case "iLangDescription": result = true; break;
                case "iLangSystemDescription": result = true; break;
                case "TypeQID_Name": result = true; break;
                case "iLangTypeQID_Name": result = true; break;
                case "CategoryQID_Name": result = true; break;
                case "iLangCategoryQID_Name": result = true; break;
                case "ClassQID_Name": result = true; break;
                case "iLangClassQID_Name": result = true; break;
                case "FolderQID_Name": result = true; break;
                case "iLangFolderQID_Name": result = true; break;
                default: result = false; break;
            }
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
    }
}
